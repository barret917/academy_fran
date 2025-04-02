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
exports.deleteQuestion = exports.createQuestion = exports.getAllQuestions = void 0;
const Question_1 = require("../models/Question");
const getAllQuestions = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const questions = yield Question_1.Question.findAll();
        res.json(questions);
    }
    catch (error) {
        res.status(500).json({ message: "Ошибка при получении вопросов", error });
    }
});
exports.getAllQuestions = getAllQuestions;
const createQuestion = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, phone } = req.body;
        const question = yield Question_1.Question.create({ name, phone });
        res.status(201).json(question);
    }
    catch (error) {
        res.status(500).json({ message: "Ошибка при создании вопроса", error });
    }
});
exports.createQuestion = createQuestion;
const deleteQuestion = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const question = yield Question_1.Question.findByPk(req.params.id);
        if (!question) {
            return res.status(404).json({ message: "Вопрос не найден" });
        }
        yield question.destroy();
        res.json({ message: "Вопрос удалён" });
    }
    catch (error) {
        res.status(500).json({ message: "Ошибка при удалении вопроса", error });
    }
});
exports.deleteQuestion = deleteQuestion;
