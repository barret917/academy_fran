import express, { Request, Response } from "express";
import {
  getAllTeachers,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
  createTeacherWithUser,
  getTeacherEnrollments,
} from "../controllers/teacherController.js";

const router = express.Router();

router.get("/teachers", async (req: Request, res: Response) => {
  try {
    await getAllTeachers(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/teachers/:id", async (req: Request, res: Response) => {
  try {
    await getTeacherById(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/teachers", async (req: Request, res: Response) => {
  try {
    await createTeacherWithUser(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.put("/teachers/:id", async (req: Request, res: Response) => {
  try {
    await updateTeacher(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/teachers/:id", async (req: Request, res: Response) => {
  try {
    await deleteTeacher(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/teachers/:id/enrollments", async (req: Request, res: Response) => {
  try {
    await getTeacherEnrollments(req, res);
  } catch (error) {
    res.status(500).json({ message: "error" });
  }
});

export default router;
