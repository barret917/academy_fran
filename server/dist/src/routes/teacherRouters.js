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
const teacherController_1 = require("../controllers/teacherController");
const router = express_1.default.Router();
router.get("/teachers", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, teacherController_1.getAllTeachers)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}));
router.get("/teachers/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, teacherController_1.getTeacherById)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}));
router.post("/teachers", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, teacherController_1.createTeacherWithUser)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}));
router.put("/teachers/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, teacherController_1.updateTeacher)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}));
router.delete("/teachers/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, teacherController_1.deleteTeacher)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}));
router.get("/teachers/:id/enrollments", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, teacherController_1.getTeacherEnrollments)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "error" });
    }
}));
exports.default = router;
