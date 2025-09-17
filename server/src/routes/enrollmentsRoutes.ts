import express, { Request, Response } from "express";
import {
  acceptEnrollment,
  createEnrollment,
  deleteEnrollment,
  getAllEnrollments,
  getEnrollmentById,
  payEnrollment,
} from "../controllers/enrollmentsController.js";

const router = express.Router();

// Создать новую запись на дисциплину
router.post("/enrollments", async (req: Request, res: Response) => {
  try {
    await createEnrollment(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});

// Получить все записи пользователя
router.get("/enrollments", async (req: Request, res: Response) => {
  try {
    await getAllEnrollments(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});

// Получить информацию о записи по ID
router.get("/enrollments/:id", async (req: Request, res: Response) => {
  try {
    await getEnrollmentById(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});

// Оплатить запись
router.post("/enrollments/:id/pay", async (req: Request, res: Response) => {
  try {
    await payEnrollment(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/enrollments/:id", async (req: Request, res: Response) => {
  try {
    await deleteEnrollment(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "error" });
  }
});

router.post("/enrollments/:id/accept", async (req: Request, res: Response) => {
  try {
    await acceptEnrollment(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "error" });
  }
});
export default router;
