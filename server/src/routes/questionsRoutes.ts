import {
  createQuestion,
  deleteQuestion,
  getAllQuestions,
} from "../controllers/questionsController.js";
import express, { Request, Response } from "express";

const router = express.Router();

router.get("/questions", async (req: Request, res: Response) => {
  try {
    await getAllQuestions(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/questions", async (req: Request, res: Response) => {
  try {
    await createQuestion(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/questions/:id", async (req: Request, res: Response) => {
  try {
    await deleteQuestion(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
