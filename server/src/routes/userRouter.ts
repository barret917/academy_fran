import {
  getProfile,
  updateProfile,
  changePassword,
  getAllStudents,
  deleteStudent,
} from "../controllers/userController.js";
import { authenticate } from "../middlewares/authMiddleware.js";
import express from "express";
const router = express.Router();

// Получение профиля текущего пользователя
router.get("/profile/me", authenticate, getProfile);

router.put("/profile/me", authenticate, updateProfile);

router.get("/getAllStudents", getAllStudents);

router.delete('/students/:id', deleteStudent);


export default router;
