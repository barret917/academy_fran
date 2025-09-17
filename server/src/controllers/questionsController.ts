import { Request, Response } from "express";
import { Question } from "../models/Question.js";

export const getAllQuestions = async (req: Request, res: Response) => {
  try {
    const questions = await Question.findAll();
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: "Ошибка при получении вопросов", error });
  }
};

export const createQuestion = async (req: Request, res: Response) => {
  try {
    const { name, phone } = req.body;
    const question = await Question.create({ name, phone });
    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({ message: "Ошибка при создании вопроса", error });
  }
};

export const deleteQuestion = async (req: Request, res: Response) => {
  try {
    const question = await Question.findByPk(req.params.id);
    if (!question) {
      return res.status(404).json({ message: "Вопрос не найден" });
    }

    await question.destroy();
    res.json({ success:true });
  } catch (error) {
    res.status(500).json({ message: "Ошибка при удалении вопроса", error });
  }
};
