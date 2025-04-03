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
exports.acceptEnrollment = exports.payEnrollment = exports.deleteEnrollment = exports.getEnrollmentById = exports.getAllEnrollments = exports.createEnrollment = void 0;
const Enrollment_1 = __importDefault(require("../models/Enrollment"));
const { Enrollment, EnrollmentStatus } = Enrollment_1.default;
const config_1 = require("../config/config");
const Notification_1 = require("../models/Notification");
const Teacher_1 = require("../models/Teacher");
const User_1 = require("../models/User");
const createEnrollment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const transaction = yield config_1.sequelize.transaction(); // Начинаем транзакцию
    try {
        // 1. Создаем заявку
        const enrollment = yield Enrollment.create(req.body, { transaction });
        // 2. Находим всех преподавателей по disciplineId
        const teachers = yield Teacher_1.Teacher.findAll({
            where: { disciplineId: req.body.disciplineId },
            transaction,
        });
        // 3. Создаем уведомления для каждого преподавателя
        if (teachers.length > 0) {
            yield Notification_1.Notification.bulkCreate(teachers.map((teacher) => ({
                teacherId: teacher.id,
                enrollmentId: enrollment.id,
                isRead: false,
                type: "enrollment_accepted",
                message: `Преподаватель принял вашу заявку на курс "`,
            })), { transaction });
        }
        // 4. Фиксируем транзакцию
        yield transaction.commit();
        // 5. Возвращаем созданную заявку с информацией об уведомлениях
        res.status(201).json(Object.assign(Object.assign({}, enrollment.toJSON()), { notificationsCount: teachers.length }));
    }
    catch (error) {
        // Откатываем транзакцию в случае ошибки
        yield transaction.rollback();
        res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
});
exports.createEnrollment = createEnrollment;
const getAllEnrollments = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { status, userId } = req.query;
        const where = {};
        if (status)
            where.status = status;
        if (userId)
            where.userId = userId;
        const enrollments = yield Enrollment.findAll({
            where,
            include: [
                { association: "student" },
                { association: "teacher" },
                { association: "discipline" },
            ],
        });
        res.json(enrollments);
    }
    catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
});
exports.getAllEnrollments = getAllEnrollments;
const getEnrollmentById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const enrollment = yield Enrollment.findByPk(id, {
            include: [
                { association: "student" },
                { association: "teacher" },
                { association: "discipline" },
                { association: "notifications" },
            ],
        });
        if (!enrollment) {
            return res.status(404).json({ message: "Enrollment not found" });
        }
        res.json(enrollment);
    }
    catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
});
exports.getEnrollmentById = getEnrollmentById;
const deleteEnrollment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const enrollment = yield Enrollment.findByPk(id);
        if (!enrollment) {
            return res.status(404).json({ message: "Enrollment not found" });
        }
        yield enrollment.destroy();
        res.status(200).json({ message: "Enrollment deleted successfully" });
    }
    catch (error) {
        res.status(500).json({
            message: "Error deleting enrollment",
            error: error.message,
        });
    }
});
exports.deleteEnrollment = deleteEnrollment;
const payEnrollment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const enrollment = yield Enrollment.findByPk(id);
        if (!enrollment) {
            return res.status(404).json({ message: "Enrollment not found" });
        }
        // Здесь должна быть логика оплаты
        yield enrollment.update({ status: EnrollmentStatus.COMPLETED });
        res.json(enrollment);
    }
    catch (error) {
        res.status(500).json({
            message: "Error processing payment",
            error: error.message,
        });
    }
});
exports.payEnrollment = payEnrollment;
const acceptEnrollment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const transaction = yield config_1.sequelize.transaction();
    try {
        const { id } = req.params;
        const { teacherId } = req.body;
        // 1. Находим заявку
        const enrollment = yield Enrollment.findByPk(id, { transaction });
        if (!enrollment) {
            yield transaction.rollback();
            return res.status(404).json({ message: "Enrollment not found" });
        }
        // 2. Проверяем, что заявка еще не принята
        if (enrollment.status === EnrollmentStatus.ACCEPTED) {
            yield transaction.rollback();
            return res.status(400).json({ message: "Enrollment already accepted" });
        }
        // 3. Обновляем заявку (только статус и teacherId)
        yield enrollment.update({
            status: EnrollmentStatus.ACCEPTED,
            teacherId, // Сохраняем ID учителя
        }, { transaction });
        const user = yield User_1.User.findByPk(enrollment.userId, { transaction });
        if (user) {
            if (!user.enrolledDisciplineIds.includes(enrollment.disciplineId)) {
                user.enrolledDisciplineIds = [
                    ...user.enrolledDisciplineIds,
                    enrollment.disciplineId,
                ];
            }
            if (!user.teachers.includes(teacherId)) {
                user.teachers = [...user.teachers, teacherId];
            }
            yield user.save({ transaction });
        }
        yield transaction.commit();
        res.json(enrollment);
    }
    catch (error) {
        yield transaction.rollback();
        res.status(500).json({
            message: "Error accepting enrollment",
            error: error.message,
        });
    }
});
exports.acceptEnrollment = acceptEnrollment;
