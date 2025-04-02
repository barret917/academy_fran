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
Object.defineProperty(exports, "__esModule", { value: true });
exports.payEnrollment = exports.getEnrollmentById = exports.getAllEnrollments = exports.createEnrollment = void 0;
const Enrollment_1 = require("../models/Enrollment");
//import { PaymentService } from "../services/paymentService";
// Создать новую запись на дисциплину
const createEnrollment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const enrollment = yield Enrollment_1.Enrollment.create(req.body);
        res.status(201).json(enrollment);
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Internal server error", error: error.message });
    }
});
exports.createEnrollment = createEnrollment;
// Получить все записи пользователя
const getAllEnrollments = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = Number(req.query.userId);
        if (isNaN(userId)) {
            return res.status(400).json({ message: "Valid user ID is required" });
        }
        const enrollments = yield Enrollment_1.Enrollment.findAll({ where: { userId } });
        res.json(enrollments);
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Internal server error", error: error.message });
    }
});
exports.getAllEnrollments = getAllEnrollments;
// Получить информацию о записи по ID
const getEnrollmentById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const enrollment = yield Enrollment_1.Enrollment.findByPk(id);
        if (!enrollment) {
            return res.status(404).json({ message: "Enrollment not found" });
        }
        res.json(enrollment);
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Internal server error", error: error.message });
    }
});
exports.getEnrollmentById = getEnrollmentById;
// Оплатить запись
const payEnrollment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        // const { paymentDetails } = req.body;
        const enrollment = yield Enrollment_1.Enrollment.findByPk(id);
        if (!enrollment) {
            return res.status(404).json({ message: "Enrollment not found" });
        }
        // Предполагаем, что есть некий сервис обработки платежей
        //const paymentResult = await PaymentService.processPayment(paymentDetails);
        //if (!paymentResult.success) {
        //return res
        //.status(400)
        //.json({ message: "Payment failed", details: paymentResult.error });
        //}
        res.json({ message: "Payment successful", enrollment });
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Internal server error", error: error.message });
    }
});
exports.payEnrollment = payEnrollment;
