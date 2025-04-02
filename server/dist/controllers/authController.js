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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPassword = exports.forgotPassword = exports.login = exports.confirmCode = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const crypto_1 = __importDefault(require("crypto"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = require("../models/User");
const express_validator_1 = require("express-validator");
const sendEmain_1 = require("../utils/sendEmain");
const register = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    yield (0, express_validator_1.body)("email").isEmail().withMessage("Некорректный email").run(req);
    yield (0, express_validator_1.body)("password")
        .isLength({ min: 6 })
        .withMessage("Пароль должен содержать минимум 6 символов")
        .run(req);
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }
    const { firstName, lastName, birthDate, phone, email, password, role } = req.body;
    try {
        let user = yield User_1.User.findOne({ where: { email } });
        if (user) {
            if (user.isConfirmed) {
                return res.status(400).json({
                    success: false,
                    message: "Пользователь уже зарегистрирован",
                });
            }
            else {
                // Обновляем код подтверждения
                user.confirmationCode = crypto_1.default.randomInt(100000, 999999).toString();
                yield user.save();
            }
        }
        else {
            const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
            user = yield User_1.User.create({
                firstName,
                lastName,
                birthDate,
                phone,
                email,
                password: hashedPassword,
                role: role || "user",
                confirmationCode: crypto_1.default.randomInt(100000, 999999).toString(),
                enrolledDisciplineIds: [],
                isConfirmed: false,
            });
        }
        yield (0, sendEmain_1.sendEmail)(email, "Подтверждение регистрации", `Ваш код: ${user.confirmationCode}`);
        res.status(201).json({ success: true, message: "Код отправлен на email" });
    }
    catch (error) {
        console.error("Ошибка при регистрации:", error);
        res.status(500).json({ success: false, message: "Ошибка при регистрации" });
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
    try {
        const user = yield User_1.User.findOne({ where: { email } });
        if (!user || !(yield bcryptjs_1.default.compare(password, user.password))) {
            return res
                .status(401)
                .json({ success: false, message: "Неверный email или пароль" });
        }
        if (!user.isConfirmed) {
            return res
                .status(403)
                .json({ success: false, message: "Email не подтвержден" });
        }
        const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || "secret", { expiresIn: "1h" });
        res.json({ success: true, token, user });
    }
    catch (error) {
        res.status(400).json({ success: false, message: "Ошибка при входе" });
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
