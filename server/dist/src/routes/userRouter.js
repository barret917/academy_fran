"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const userController_1 = require("../controllers/userController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
// Получение профиля текущего пользователя
router.get("/profile/me", authMiddleware_1.authenticate, userController_1.getProfile);
router.put("/profile/me", authMiddleware_1.authenticate, userController_1.updateProfile);
router.get("/getAllStudents", userController_1.getAllStudents);
router.delete('/students/:id', userController_1.deleteStudent);
exports.default = router;
