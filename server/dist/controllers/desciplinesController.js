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
exports.validateId = exports.validateDiscipline = exports.deleteDiscipline = exports.updateDiscipline = exports.createDiscipline = exports.getDisciplineById = exports.getAllDisciplines = void 0;
const Discipline_1 = require("../models/Discipline");
const express_validator_1 = require("express-validator");
const validateDiscipline = [
    (0, express_validator_1.body)("title").notEmpty().withMessage("Title is required"),
    (0, express_validator_1.body)("image").notEmpty().withMessage("Image is required"),
    (0, express_validator_1.body)("duration")
        .isInt({ min: 1 })
        .withMessage("Duration must be a positive integer"),
    (0, express_validator_1.body)("description").notEmpty().withMessage("Description is required"),
    (0, express_validator_1.body)("priceGroup")
        .isFloat({ min: 0 })
        .withMessage("PriceGroup must be a positive number"),
    (0, express_validator_1.body)("priceIndividual")
        .isFloat({ min: 0 })
        .withMessage("PriceIndividual must be a positive number"),
    (0, express_validator_1.body)("priceCourse")
        .isFloat({ min: 0 })
        .withMessage("PriceCourse must be a positive number"),
];
exports.validateDiscipline = validateDiscipline;
const validateId = [
    (0, express_validator_1.param)("id").isInt().withMessage("ID must be a valid integer"),
];
exports.validateId = validateId;
const getAllDisciplines = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const disciplines = yield Discipline_1.Discipline.findAll();
        res.json(disciplines);
    }
    catch (error) {
        res
            .status(500)
            .json({ error: "Failed to fetch disciplines", details: error.message });
    }
});
exports.getAllDisciplines = getAllDisciplines;
const getDisciplineById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { id } = req.params;
        const discipline = yield Discipline_1.Discipline.findByPk(id);
        if (!discipline) {
            return res.status(404).json({ error: "Discipline not found" });
        }
        res.json(discipline);
    }
    catch (error) {
        res
            .status(500)
            .json({ error: "Failed to fetch discipline", details: error.message });
    }
});
exports.getDisciplineById = getDisciplineById;
const createDiscipline = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { title, image, duration, description, priceGroup, priceIndividual, priceCourse, } = req.body;
        const newDiscipline = yield Discipline_1.Discipline.create({
            title,
            image,
            duration,
            description,
            priceGroup,
            priceIndividual,
            priceCourse,
        });
        res.status(201).json(newDiscipline);
    }
    catch (error) {
        res
            .status(500)
            .json({ error: "Failed to create discipline", details: error.message });
    }
});
exports.createDiscipline = createDiscipline;
const updateDiscipline = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { id } = req.params;
        const { title, image, duration, description, priceGroup, priceIndividual, priceCourse, } = req.body;
        const discipline = yield Discipline_1.Discipline.findByPk(id);
        if (!discipline) {
            return res.status(404).json({ error: "Discipline not found" });
        }
        yield discipline.update({
            title,
            image,
            duration,
            description,
            priceGroup,
            priceIndividual,
            priceCourse,
        });
        res.json(discipline);
    }
    catch (error) {
        res
            .status(500)
            .json({ error: "Failed to update discipline", details: error.message });
    }
});
exports.updateDiscipline = updateDiscipline;
const deleteDiscipline = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { id } = req.params;
        const discipline = yield Discipline_1.Discipline.findByPk(id);
        if (!discipline) {
            return res.status(404).json({ error: "Discipline not found" });
        }
        yield discipline.destroy();
        res.json({ message: "Discipline deleted successfully" });
    }
    catch (error) {
        res
            .status(500)
            .json({ error: "Failed to delete discipline", details: error.message });
    }
});
exports.deleteDiscipline = deleteDiscipline;
