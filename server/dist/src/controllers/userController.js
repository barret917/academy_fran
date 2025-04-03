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
exports.deleteStudent = exports.getAllStudents = exports.changePassword = exports.updateProfile = exports.getProfile = void 0;
const express_validator_1 = require("express-validator");
const User_1 = require("../models/User");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const getProfile = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        if (!req.user) {
            res.status(401).json({ success: false, message: "Не авторизован" });
            return;
        }
        const user = yield User_1.User.findByPk(req.user.id, {
            attributes: { exclude: ["password", "confirmationCode"] },
        });
        if (!user) {
            res
                .status(404)
                .json({ success: false, message: "Пользователь не найден" });
            return;
        }
        res.json({ success: true, user });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Ошибка сервера" });
    }
});
exports.getProfile = getProfile;
const updateProfile = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        if (!req.user) {
            res.status(401).json({ success: false, message: "Не авторизован" });
            return;
        }
        const user = yield User_1.User.findByPk(req.user.id);
        if (!user) {
            res
                .status(404)
                .json({ success: false, message: "Пользователь не найден" });
            return;
        }
        const { firstName, lastName, phone, birthDate } = req.body;
        if (firstName)
            user.firstName = firstName;
        if (lastName)
            user.lastName = lastName;
        if (phone)
            user.phone = phone;
        if (birthDate)
            user.birthDate = new Date(birthDate);
        yield user.save();
        res.json({ success: true, message: "Профиль обновлен", user });
    }
    catch (error) {
        console.error("Ошибка при обновлении профиля:", error);
        res.status(500).json({ success: false, message: "Ошибка сервера" });
    }
});
exports.updateProfile = updateProfile;
const changePassword = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    yield (0, express_validator_1.body)("oldPassword").isString().run(req);
    yield (0, express_validator_1.body)("newPassword").isLength({ min: 6 }).run(req);
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }
    try {
        const userId = req.user.id;
        const { oldPassword, newPassword } = req.body;
        const user = yield User_1.User.findByPk(userId);
        if (!user) {
            return res
                .status(404)
                .json({ success: false, message: "Пользователь не найден" });
        }
        const isMatch = yield bcryptjs_1.default.compare(oldPassword, user.password);
        if (!isMatch) {
            return res
                .status(400)
                .json({ success: false, message: "Неверный пароль" });
        }
        user.password = yield bcryptjs_1.default.hash(newPassword, 10);
        yield user.save();
        res.json({ success: true, message: "Пароль успешно изменён" });
    }
    catch (error) {
        console.error("🔥 Ошибка при смене пароля:", error);
        res.status(500).json({ success: false, message: "Ошибка сервера" });
    }
});
exports.changePassword = changePassword;
const getAllStudents = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const students = yield User_1.User.findAll({
            where: { role: 'user' },
            attributes: {
                exclude: [
                    'password',
                    'confirmationCode',
                    'isConfirmed',
                    'created_at',
                    'updated_at',
                ],
            },
            order: [['lastName', 'ASC']],
        });
        return res.json(students);
    }
    catch (error) {
        console.error('Не удалось получить всех студентов', error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
});
exports.getAllStudents = getAllStudents;
const deleteStudent = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const student = yield User_1.User.findByPk(id);
        if (!student)
            return res.status(404).json({ error: 'Студент не найден' });
        yield student.destroy();
        return res.status(200).json({ success: true });
    }
    catch (error) {
        return res.status(500).json({ message: 'Interval Server Error' });
    }
});
exports.deleteStudent = deleteStudent;
