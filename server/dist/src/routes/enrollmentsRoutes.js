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
const express_1 = __importDefault(require("express"));
const enrollmentsController_1 = require("../controllers/enrollmentsController");
const router = express_1.default.Router();
// Создать новую запись на дисциплину
router.post("/enrollments", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, enrollmentsController_1.createEnrollment)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}));
// Получить все записи пользователя
router.get("/enrollments", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, enrollmentsController_1.getAllEnrollments)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}));
// Получить информацию о записи по ID
router.get("/enrollments/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, enrollmentsController_1.getEnrollmentById)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}));
// Оплатить запись
router.post("/enrollments/:id/pay", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, enrollmentsController_1.payEnrollment)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}));
router.delete("/enrollments/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, enrollmentsController_1.deleteEnrollment)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "error" });
    }
}));
router.post("/enrollments/:id/accept", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, enrollmentsController_1.acceptEnrollment)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "error" });
    }
}));
exports.default = router;
