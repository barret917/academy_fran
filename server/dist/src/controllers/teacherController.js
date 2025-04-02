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
exports.getTeacherEnrollments = exports.deleteTeacher = exports.updateTeacher = exports.createTeacher = exports.createTeacherWithUser = exports.markNotificationAsRead = exports.getTeacherNotifications = exports.getTeacherById = exports.getAllTeachers = void 0;
const Teacher_1 = require("../models/Teacher");
const Notification_1 = require("../models/Notification");
const uuid_1 = require("uuid");
const User_1 = require("models/User");
const sendEmain_1 = require("utils/sendEmain");
const Enrollment_1 = __importDefault(require("../models/Enrollment"));
const Discipline_1 = require("models/Discipline");
const { Enrollment, EnrollmentStatus } = Enrollment_1.default;
const getAllTeachers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const teachers = yield Teacher_1.Teacher.findAll({
            include: [
                { association: "discipline" },
                { association: "enrollments" },
                { association: "notifications" },
            ],
        });
        res.json(teachers);
    }
    catch (error) {
        res.status(500).json({
            message: "Error getting teachers",
            error: error.message,
        });
    }
});
exports.getAllTeachers = getAllTeachers;
const getTeacherById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const teacher = yield Teacher_1.Teacher.findByPk(req.params.id, {
            include: [
                { association: "discipline" },
                {
                    association: "enrollments",
                    include: [{ association: "student" }],
                },
                {
                    association: "notifications",
                    include: [{ association: "enrollment" }],
                },
            ],
        });
        if (!teacher) {
            return res.status(404).json({ message: "Teacher not found" });
        }
        res.json(teacher);
    }
    catch (error) {
        res.status(500).json({
            message: "Error getting teacher",
            error: error.message,
        });
    }
});
exports.getTeacherById = getTeacherById;
const getTeacherNotifications = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const { isRead } = req.query;
        const where = { teacherId: id };
        if (isRead)
            where.isRead = isRead === "true";
        const notifications = yield Notification_1.Notification.findAll({
            where,
            include: [
                {
                    association: "enrollment",
                    include: [{ association: "student" }, { association: "discipline" }],
                },
            ],
            order: [["createdAt", "DESC"]],
        });
        res.json(notifications);
    }
    catch (error) {
        res.status(500).json({
            message: "Error getting notifications",
            error: error.message,
        });
    }
});
exports.getTeacherNotifications = getTeacherNotifications;
const markNotificationAsRead = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const notification = yield Notification_1.Notification.findByPk(id);
        if (!notification) {
            return res.status(404).json({ message: "Notification not found" });
        }
        yield notification.update({ isRead: true });
        res.json(notification);
    }
    catch (error) {
        res.status(500).json({
            message: "Error updating notification",
            error: error.message,
        });
    }
});
exports.markNotificationAsRead = markNotificationAsRead;
// Генерация временного пароля
const generateTempPassword = () => {
    return (0, uuid_1.v4)().replace(/-/g, "").substring(0, 10); // Пример: "a1b2c3d4e5"
};
const createTeacherWithUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, email, phone, disciplineId, description, achievements, photo, } = req.body;
        // 1. Создаем пользователя
        const tempPassword = generateTempPassword();
        const [firstName, ...lastNameParts] = name.split(" ");
        const lastName = lastNameParts.join(" ") || "";
        const user = yield User_1.User.create({
            firstName,
            lastName,
            email,
            birthDate: undefined,
            phone,
            password: tempPassword, // Пароль должен быть захэширован в хуке beforeCreate
            role: "teacher",
            isConfirmed: true, // Пропускаем подтверждение email для учителей
            enrolledDisciplineIds: [],
        });
        // 2. Создаем учителя
        const teacher = yield Teacher_1.Teacher.create({
            userId: user.id,
            name,
            email,
            phone,
            disciplineId,
            description,
            achievements,
            photo,
            students: [],
        });
        // 3. Отправляем письмо с учетными данными
        const emailSubject = "Ваши учетные данные для Frantsuz Academy";
        const emailText = `Здравствуйте, ${name}!\n\n` +
            `Вы были зарегистрированы как преподаватель в Frantsuz Academy.\n\n` +
            `Ваши данные для входа:\n` +
            `Email: ${email}\n` +
            `Пароль: ${tempPassword}\n\n` +
            `Рекомендуем сменить пароль после первого входа.\n\n` +
            `С уважением,\nКоманда Frantsuz Academy`;
        yield (0, sendEmain_1.sendEmail)(email, emailSubject, emailText);
        res.status(201).json(teacher);
    }
    catch (error) {
        console.error("Error creating teacher:", error);
        res.status(500).json({ message: "Не удалось создать преподавателя" });
    }
});
exports.createTeacherWithUser = createTeacherWithUser;
const createTeacher = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { disciplineId, name, achievements, description, phone, email, students, photo, userId, } = req.body;
        const achievementsArray = Array.isArray(achievements) ? achievements : [];
        const teacher = yield Teacher_1.Teacher.create({
            disciplineId,
            name,
            achievements: achievementsArray,
            description,
            phone,
            email,
            students,
            photo,
            userId,
        });
        res.status(201).json(teacher);
    }
    catch (error) {
        res.status(500).json({
            message: "Error creating teacher",
            error: error.message,
        });
    }
});
exports.createTeacher = createTeacher;
const updateTeacher = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const teacher = yield Teacher_1.Teacher.findByPk(req.params.id);
        if (!teacher) {
            return res.status(404).json({ message: "Teacher not found" });
        }
        yield teacher.update(req.body);
        res.json(teacher);
    }
    catch (error) {
        res.status(500).json({
            message: "Error updating teacher",
            error: error.message,
        });
    }
});
exports.updateTeacher = updateTeacher;
const deleteTeacher = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const teacher = yield Teacher_1.Teacher.findByPk(req.params.id);
        if (!teacher) {
            return res.status(404).json({ message: "Teacher not found" });
        }
        yield teacher.destroy();
        res.json({ message: "Teacher deleted successfully" });
    }
    catch (error) {
        res.status(500).json({
            message: "Error deleting teacher",
            error: error.message,
        });
    }
});
exports.deleteTeacher = deleteTeacher;
const getTeacherEnrollments = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { teacherId } = req.params;
        const { status } = req.query;
        console.log(`Fetching enrollments for teacherId: ${teacherId}`); // Логирование
        // Проверяем существование преподавателя
        const teacher = yield Teacher_1.Teacher.findByPk(teacherId, {
            attributes: ["id", "disciplineId"],
        });
        if (!teacher) {
            console.log(`Teacher not found with id: ${teacherId}`); // Логирование
            return res.status(404).json({ message: "Преподаватель не найден" });
        }
        // Ищем заявки
        const whereCondition = Object.assign({ teacherId: teacher.id }, (status && { status }));
        console.log("Where condition:", whereCondition); // Логирование
        const enrollments = yield Enrollment.findAll({
            where: whereCondition,
            include: [
                {
                    model: User_1.User,
                    as: "student",
                    attributes: ["id", "firstName", "lastName"],
                },
                {
                    model: Discipline_1.Discipline,
                    as: "discipline",
                    attributes: ["id", "name"],
                },
            ],
            order: [["createdAt", "DESC"]],
        });
        console.log(`Found ${enrollments.length} enrollments`); // Логирование
        res.json({
            teacherId: teacher.id,
            disciplineId: teacher.disciplineId,
            enrollments,
            total: enrollments.length,
        });
    }
    catch (error) {
        console.error("Error in getTeacherEnrollments:", error); // Логирование
        res.status(500).json({
            message: "Ошибка при получении заявок преподавателя",
            error: error.message,
        });
    }
});
exports.getTeacherEnrollments = getTeacherEnrollments;
