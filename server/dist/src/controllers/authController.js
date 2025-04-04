"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUser = exports.refresh = exports.resetPassword = exports.forgotPassword = exports.login = exports.confirmCode = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const crypto_1 = __importDefault(require("crypto"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = require("../models/User");
const express_validator_1 = require("express-validator");
const sendEmain_1 = require("../utils/sendEmain");
const token_1 = require("../utils/token");
const register = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // Расширенная валидация
    yield (0, express_validator_1.body)("email").isEmail().normalizeEmail().run(req);
    yield (0, express_validator_1.body)("password")
        .isLength({ min: 8 })
        .withMessage("Пароль должен содержать минимум 8 символов")
        .matches(/[0-9]/)
        .withMessage("Пароль должен содержать хотя бы одну цифру")
        .matches(/[a-zA-Z]/)
        .withMessage("Пароль должен содержать хотя бы одну букву")
        .run(req);
    yield (0, express_validator_1.body)("firstName").notEmpty().trim().run(req);
    yield (0, express_validator_1.body)("lastName").notEmpty().trim().run(req);
    yield (0, express_validator_1.body)("phone").isMobilePhone("any").run(req);
    yield (0, express_validator_1.body)("birthDate").isISO8601().toDate().run(req);
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: "Ошибка валидации",
            errors: errors.array(),
        });
    }
    const { firstName, lastName, birthDate, phone, email, password, role } = req.body;
    try {
        const existingUserByEmail = yield User_1.User.findOne({
            where: { email },
            attributes: { exclude: ["teachers"] },
        });
        if (existingUserByEmail === null || existingUserByEmail === void 0 ? void 0 : existingUserByEmail.isConfirmed) {
            return res.status(400).json({
                success: false,
                message: "Пользователь с этим email уже зарегистрирован",
            });
        }
        const existingUserByPhone = yield User_1.User.findOne({
            where: { phone },
            attributes: [
                "id",
                "firstName",
                "lastName",
                "email",
                "phone",
                "isConfirmed",
            ],
        });
        if (existingUserByPhone) {
            return res.status(400).json({
                success: false,
                message: "Этот номер телефона уже используется",
            });
        }
        const confirmationCode = crypto_1.default.randomInt(100000, 999999).toString();
        const userData = {
            firstName,
            lastName,
            birthDate,
            phone,
            email,
            password,
            role: role || "user" || "teacher",
            confirmationCode,
            isConfirmed: false,
            enrolledDisciplineIds: [],
        };
        let user = existingUserByEmail;
        if (user) {
            yield user.update(userData);
        }
        else {
            user = yield User_1.User.create(userData, {
                fields: [
                    "id",
                    "firstName",
                    "lastName",
                    "email",
                    "phone",
                    "role",
                    "isConfirmed",
                    "birthDate",
                    "confirmationCode",
                    "enrolledDisciplineIds",
                ],
            });
        }
        // Отправка email (лучше вынести в очередь)
        yield (0, sendEmain_1.sendEmail)(email, "Подтверждение регистрации", `Для завершения регистрации введите код: ${confirmationCode}`);
        // Не возвращаем код подтверждения в ответе
        return res.status(201).json({
            success: true,
            message: "Код подтверждения отправлен на ваш email",
        });
    }
    catch (error) {
        console.error("Ошибка при регистрации:", error);
        return res.status(500).json({
            success: false,
            message: "Ошибка при регистрации",
        });
    }
});
exports.register = register;
const confirmCode = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    yield (0, express_validator_1.body)("email").isEmail().withMessage("Некорректный email").run(req);
    yield (0, express_validator_1.body)("code")
        .isNumeric()
        .isLength({ min: 6, max: 6 })
        .withMessage("Некорректный код")
        .run(req);
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }
    const { email, code } = req.body;
    try {
        const user = yield User_1.User.findOne({ where: { email } });
        if (!user || user.confirmationCode !== code) {
            return res.status(400).json({ success: false, message: "Неверный код" });
        }
        user.isConfirmed = true;
        user.confirmationCode = null;
        yield user.save();
        res.json({ success: true, message: "Email подтвержден" });
    }
    catch (error) {
        console.error("Ошибка при подтверждении кода:", error);
        res.status(500).json({ success: false, message: "Ошибка сервера" });
    }
});
exports.confirmCode = confirmCode;
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email и пароль обязательны",
        });
    }
    try {
        // Явно указываем какие атрибуты выбирать
        const user = yield User_1.User.findOne({
            where: { email },
            attributes: [
                "id",
                "email",
                "password",
                "firstName",
                "lastName",
                "role",
                "isConfirmed",
            ],
        });
        if (!user) {
            console.log(`Пользователь с email ${email} не найден`);
            return res.status(401).json({
                success: false,
                message: "Неверный email или пароль",
            });
        }
        console.log(`Найден пользователь: ${user.email}, isConfirmed: ${user.isConfirmed}`);
        const isMatch = yield user.comparePassword(password);
        if (!isMatch) {
            console.log(`Неверный пароль для пользователя ${email}`);
            return res.status(401).json({
                success: false,
                message: "Неверный email или пароль",
            });
        }
        const payload = {
            id: user.id,
            role: user.role,
            email: user.email,
        };
        const { accessToken, refreshToken } = (0, token_1.generateTokens)(payload);
        console.log(`Успешный вход для пользователя ${email}`);
        res.json({
            success: true,
            accessToken,
            refreshToken,
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role,
                isConfirmed: user.isConfirmed,
            },
        });
    }
    catch (error) {
        console.error("Ошибка при входе:", error);
        res.status(500).json({
            success: false,
            message: "Внутренняя ошибка сервера",
            error: error.message,
        });
    }
});
exports.login = login;
const forgotPassword = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    yield (0, express_validator_1.body)("email").isEmail().withMessage("Некорректный email").run(req);
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }
    const { email } = req.body;
    try {
        const user = yield User_1.User.findOne({ where: { email } });
        if (!user) {
            return res
                .status(404)
                .json({ success: false, message: "Пользователь не найден" });
        }
        const token = jsonwebtoken_1.default.sign({ userId: user.id }, process.env.JWT_SECRET || "8934haw3df72gfad93awd", {
            expiresIn: "1h",
        });
        console.log(`Ссылка для восстановления пароля: ${process.env.CLIENT_URL}/reset-password/${token}`);
        res.json({
            success: true,
            message: "Ссылка для восстановления пароля отправлена на почту",
        });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Ошибка сервера" });
    }
});
exports.forgotPassword = forgotPassword;
const resetPassword = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    yield (0, express_validator_1.body)("password")
        .isLength({ min: 6 })
        .withMessage("Пароль должен содержать минимум 6 символов")
        .run(req);
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }
    const { token, password } = req.body;
    try {
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET || "8934haw3df72gfad93awd");
        const user = yield User_1.User.findByPk(decoded.userId);
        if (!user) {
            return res
                .status(404)
                .json({ success: false, message: "Пользователь не найден" });
        }
        const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
        user.password = hashedPassword;
        yield user.save();
        res.json({ success: true, message: "Пароль успешно обновлен" });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: "Неверный или истекший токен",
        });
    }
});
exports.resetPassword = resetPassword;
const refresh = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { refreshToken } = req.body;
    if (!refreshToken) {
        return res.status(401).json({ message: "Нет refresh токена" });
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(refreshToken, process.env.JWT_REFRESH_SECRET || "refresh_secret_key");
        const payload = { id: decoded.id, role: decoded.role };
        const { accessToken, refreshToken: newRefreshToken } = (0, token_1.generateTokens)(payload);
        res.json({ accessToken, refreshToken: newRefreshToken });
    }
    catch (error) {
        res.status(403).json({ message: "Невалидный или истёкший refresh токен" });
    }
});
exports.refresh = refresh;
const updateUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    // Валидация
    yield (0, express_validator_1.body)("firstName").optional().isString().run(req);
    yield (0, express_validator_1.body)("lastName").optional().isString().run(req);
    yield (0, express_validator_1.body)("phone").optional().isString().run(req);
    yield (0, express_validator_1.body)("birthDate").optional().isISO8601().run(req);
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }
    try {
        // Получаем ID пользователя из JWT токена (предполагается, что middleware auth уже добавил user в req)
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!userId) {
            return res
                .status(401)
                .json({ success: false, message: "Не авторизован" });
        }
        const user = yield User_1.User.findByPk(userId);
        if (!user) {
            return res
                .status(404)
                .json({ success: false, message: "Пользователь не найден" });
        }
        // Обновляем только те поля, которые пришли в запросе
        const { firstName, lastName, phone, birthDate } = req.body;
        if (firstName !== undefined)
            user.firstName = firstName;
        if (lastName !== undefined)
            user.lastName = lastName;
        if (phone !== undefined)
            user.phone = phone;
        if (birthDate !== undefined)
            user.birthDate = new Date(birthDate);
        yield user.save();
        const userData = user.get();
        const { password, confirmationCode } = userData, safeUserData = __rest(userData, ["password", "confirmationCode"]);
        res.json({ success: true, message: "Профиль обновлен", user: userData });
    }
    catch (error) {
        console.error("Ошибка при обновлении профиля:", error);
        res.status(500).json({ success: false, message: "Ошибка сервера" });
    }
});
exports.updateUser = updateUser;
