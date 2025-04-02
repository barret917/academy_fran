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
exports.deleteTeacher = exports.updateTeacher = exports.createTeacher = exports.getTeacherById = exports.getAllTeachers = void 0;
const Teacher_1 = require("../models/Teacher");
const getAllTeachers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const teachers = yield Teacher_1.Teacher.findAll();
        res.json(teachers);
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Ошибка при получении преподавателей", error });
    }
});
exports.getAllTeachers = getAllTeachers;
const getTeacherById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const teacher = yield Teacher_1.Teacher.findByPk(req.params.id);
        if (!teacher) {
            return res.status(404).json({ message: "Преподаватель не найден" });
        }
        res.json(teacher);
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Ошибка при получении преподавателя", error });
    }
});
exports.getTeacherById = getTeacherById;
const createTeacher = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { disciplineId, name, achievements, description } = req.body;
        const teacher = yield Teacher_1.Teacher.create({
            disciplineId,
            name,
            achievements,
            description,
        });
        res.status(201).json(teacher);
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Ошибка при создании преподавателя", error });
    }
});
exports.createTeacher = createTeacher;
const updateTeacher = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const teacher = yield Teacher_1.Teacher.findByPk(req.params.id);
        if (!teacher) {
            return res.status(404).json({ message: "Преподаватель не найден" });
        }
        yield teacher.update(req.body);
        res.json(teacher);
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Ошибка при обновлении преподавателя", error });
    }
});
exports.updateTeacher = updateTeacher;
const deleteTeacher = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const teacher = yield Teacher_1.Teacher.findByPk(req.params.id);
        if (!teacher) {
            return res.status(404).json({ message: "Преподаватель не найден" });
        }
        yield teacher.destroy();
        res.json({ message: "Преподаватель удалён" });
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Ошибка при удалении преподавателя", error });
    }
});
exports.deleteTeacher = deleteTeacher;
