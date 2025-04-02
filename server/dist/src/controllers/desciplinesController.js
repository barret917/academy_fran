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
exports.validateId = exports.validateDiscipline = exports.deleteDiscipline = exports.updateDiscipline = exports.createDiscipline = exports.getDisciplineById = exports.getAllDisciplines = exports.getDisciplinesPreview = void 0;
const Discipline_1 = require("../models/Discipline");
const express_validator_1 = require("express-validator");
const validateDiscipline = [
    (0, express_validator_1.body)('name').notEmpty().withMessage('Название обязательно'),
    (0, express_validator_1.body)('mainImage')
        .notEmpty()
        .withMessage('Главное изображение обязательно')
        .isURL()
        .withMessage('mainImage должно быть ссылкой'),
    (0, express_validator_1.body)('duration')
        .notEmpty()
        .withMessage('Продолжительность обязательна')
        .isString()
        .withMessage('Продолжительность должна быть строкой'),
    (0, express_validator_1.body)('description')
        .notEmpty()
        .withMessage('Описание обязательно')
        .isString()
        .withMessage('Описание должно быть строкой'),
    (0, express_validator_1.body)('benefits')
        .isArray({ min: 1 })
        .withMessage('Укажите хотя бы одно преимущество'),
    (0, express_validator_1.body)('benefits.*')
        .isString()
        .withMessage('Каждое преимущество должно быть строкой'),
    (0, express_validator_1.body)('priceIndividual')
        .notEmpty()
        .withMessage('Цена за индивидуальное занятие обязательна')
        .isFloat({ min: 0 })
        .withMessage('Цена должна быть положительным числом'),
    (0, express_validator_1.body)('priceGroup')
        .notEmpty()
        .withMessage('Цена за групповое занятие обязательна')
        .isFloat({ min: 0 })
        .withMessage('Цена должна быть положительным числом'),
    (0, express_validator_1.body)('priceCourse')
        .notEmpty()
        .withMessage('Цена за курс обязательна')
        .isFloat({ min: 0 })
        .withMessage('Цена должна быть положительным числом'),
    (0, express_validator_1.body)('images').isArray().withMessage('images должно быть массивом ссылок'),
    (0, express_validator_1.body)('images.*')
        .isURL()
        .withMessage('Каждое изображение должно быть ссылкой'),
];
exports.validateDiscipline = validateDiscipline;
const validateId = [(0, express_validator_1.param)('id').isInt().withMessage('ID должен быть числом')];
exports.validateId = validateId;
const getAllDisciplines = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const disciplines = yield Discipline_1.Discipline.findAll();
        res.json(disciplines);
    }
    catch (error) {
        res
            .status(500)
            .json({
            error: 'Не удалось получить дисциплины',
            details: error.message,
        });
    }
});
exports.getAllDisciplines = getAllDisciplines;
const getDisciplineById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const { id } = req.params;
        const discipline = yield Discipline_1.Discipline.findOne({ where: { id: id } });
        if (!discipline)
            return res.status(404).json({ error: 'Дисциплина не найдена' });
        res.json(discipline);
    }
    catch (error) {
        res
            .status(500)
            .json({
            error: 'Ошибка при получении дисциплины',
            details: error.message,
        });
    }
});
exports.getDisciplineById = getDisciplineById;
const createDiscipline = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const { name, mainImage, duration, description, benefits, priceGroup, priceIndividual, priceCourse, images, } = req.body;
        const newDiscipline = yield Discipline_1.Discipline.create({
            name,
            mainImage,
            duration,
            description,
            benefits,
            priceGroup,
            priceIndividual,
            priceCourse,
            images,
        });
        res.status(201).json(newDiscipline);
    }
    catch (error) {
        res
            .status(500)
            .json({ error: 'Ошибка создания дисциплины', details: error.message });
    }
});
exports.createDiscipline = createDiscipline;
const updateDiscipline = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const { id } = req.params;
        const { name, mainImage, duration, description, benefits, priceGroup, priceIndividual, priceCourse, images, } = req.body;
        const discipline = yield Discipline_1.Discipline.findByPk(id);
        if (!discipline)
            return res.status(404).json({ error: 'Дисциплина не найдена' });
        yield discipline.update({
            name,
            mainImage,
            duration,
            description,
            benefits,
            priceGroup,
            priceIndividual,
            priceCourse,
            images,
        });
        res.json(discipline);
    }
    catch (error) {
        res
            .status(500)
            .json({ error: 'Ошибка обновления дисциплины', details: error.message });
    }
});
exports.updateDiscipline = updateDiscipline;
const deleteDiscipline = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const { id } = req.params;
        const discipline = yield Discipline_1.Discipline.findByPk(id);
        if (!discipline)
            return res.status(404).json({ error: 'Дисциплина не найдена' });
        yield discipline.destroy();
        res.json({ message: 'Дисциплина успешно удалена' });
    }
    catch (error) {
        res
            .status(500)
            .json({ error: 'Ошибка при удалении', details: error.message });
    }
});
exports.deleteDiscipline = deleteDiscipline;
const getDisciplinesPreview = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const disciplines = yield Discipline_1.Discipline.findAll({
            attributes: ['id', 'name', 'mainImage']
        });
        res.json(disciplines);
    }
    catch (error) {
        res
            .status(500)
            .json({ error: 'Ошибка при получении дисциплин для главной страницы' });
    }
});
exports.getDisciplinesPreview = getDisciplinesPreview;
function findAll(arg0) {
    throw new Error('Function not implemented.');
}
