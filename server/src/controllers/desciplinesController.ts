import { Request, Response } from "express";
import { Discipline } from "../models/Discipline.js";
import { body, param, validationResult } from "express-validator";
import path from "path";

interface MulterRequest extends Request {
  files?:
    | {
        [fieldname: string]: Express.Multer.File[];
      }
    | Express.Multer.File[];
}

const validateDiscipline = [
  body("name").notEmpty().withMessage("Название обязательно"),

  body("mainImage")
    .notEmpty()
    .withMessage("Главное изображение обязательно")
    .isURL()
    .withMessage("mainImage должно быть ссылкой"),

  body("duration")
    .notEmpty()
    .withMessage("Продолжительность обязательна")
    .isString()
    .withMessage("Продолжительность должна быть строкой"),

  body("description")
    .notEmpty()
    .withMessage("Описание обязательно")
    .isString()
    .withMessage("Описание должно быть строкой"),

  body("benefits")
    .isArray({ min: 1 })
    .withMessage("Укажите хотя бы одно преимущество"),
  body("benefits.*")
    .isString()
    .withMessage("Каждое преимущество должно быть строкой"),

  body("priceIndividual")
    .notEmpty()
    .withMessage("Цена за индивидуальное занятие обязательна")
    .isFloat({ min: 0 })
    .withMessage("Цена должна быть положительным числом"),

  body("priceGroup")
    .notEmpty()
    .withMessage("Цена за групповое занятие обязательна")
    .isFloat({ min: 0 })
    .withMessage("Цена должна быть положительным числом"),

  body("priceCourse")
    .notEmpty()
    .withMessage("Цена за курс обязательна")
    .isFloat({ min: 0 })
    .withMessage("Цена должна быть положительным числом"),

  body("images").isArray().withMessage("images должно быть массивом ссылок"),
  body("images.*")
    .isURL()
    .withMessage("Каждое изображение должно быть ссылкой"),
];

const validateId = [param("id").isInt().withMessage("ID должен быть числом")];

const getAllDisciplines = async (req: Request, res: Response) => {
  try {
    const disciplines = await Discipline.findAll();
    res.json(disciplines);
  } catch (error: any) {
    res.status(500).json({
      error: "Не удалось получить дисциплины",
      details: error.message,
    });
  }
};

const getDisciplineById = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { id } = req.params;
    const discipline = await Discipline.findOne({ where: { id: id } });
    if (!discipline)
      return res.status(404).json({ error: "Дисциплина не найдена" });
    res.json(discipline);
  } catch (error: any) {
    res.status(500).json({
      error: "Ошибка при получении дисциплины",
      details: error.message,
    });
  }
};

const createDiscipline = async (req: MulterRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const {
      name,
      duration,
      description,
      benefits,
      priceGroup,
      priceIndividual,
      priceCourse,
    } = req.body;

    // Обработка главного изображения
    const mainImage = Array.isArray(req.files)
      ? null
      : req.files?.mainImage?.[0]
      ? `/uploads/disciplines/${req.files.mainImage[0].filename}`
      : null;

    // Обработка дополнительных изображений
    const images = Array.isArray(req.files)
      ? []
      : req.files?.images
      ? req.files.images.map((file) => `/uploads/disciplines/${file.filename}`)
      : [];

    if (!mainImage) {
      return res.status(400).json({ error: "Главное изображение обязательно" });
    }

    const newDiscipline = await Discipline.create({
      name,
      mainImage,
      duration,
      description,
      benefits: JSON.parse(benefits),
      priceGroup,
      priceIndividual,
      priceCourse,
      images,
    });

    res.status(201).json(newDiscipline);
  } catch (error: any) {
    res
      .status(500)
      .json({ error: "Ошибка создания дисциплины", details: error.message });
  }
};

const updateDiscipline = async (req: MulterRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { id } = req.params;
    const {
      name,
      duration,
      description,
      benefits,
      priceGroup,
      priceIndividual,
      priceCourse,
    } = req.body;

    const discipline = await Discipline.findByPk(id);
    if (!discipline)
      return res.status(404).json({ error: "Дисциплина не найдена" });

    // Обработка главного изображения
    const mainImage = Array.isArray(req.files)
      ? discipline.mainImage
      : req.files?.mainImage?.[0]
      ? `/uploads/disciplines/${req.files.mainImage[0].filename}`
      : discipline.mainImage;

    // Обработка дополнительных изображений
    const images = Array.isArray(req.files)
      ? discipline.images
      : req.files?.images
      ? req.files.images.map((file) => `/uploads/disciplines/${file.filename}`)
      : discipline.images;

    await discipline.update({
      name,
      mainImage,
      duration,
      description,
      benefits: JSON.parse(benefits),
      priceGroup,
      priceIndividual,
      priceCourse,
      images,
    });

    res.json(discipline);
  } catch (error: any) {
    res
      .status(500)
      .json({ error: "Ошибка обновления дисциплины", details: error.message });
  }
};

const deleteDiscipline = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { id } = req.params;
    const discipline = await Discipline.findByPk(id);
    if (!discipline)
      return res.status(404).json({ error: "Дисциплина не найдена" });
    await discipline.destroy();
    res.json({ succes: true });
  } catch (error: any) {
    res
      .status(500)
      .json({ error: "Ошибка при удалении", details: error.message });
  }
};

const getDisciplinesPreview = async (req: Request, res: Response) => {
  try {
    const disciplines = await Discipline.findAll({
      attributes: ["id", "name", "mainImage"],
    });
    res.json(disciplines);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Ошибка при получении дисциплин для главной страницы" });
  }
};

export {
  getDisciplinesPreview,
  getAllDisciplines,
  getDisciplineById,
  createDiscipline,
  updateDiscipline,
  deleteDiscipline,
  validateDiscipline,
  validateId,
};
function findAll(arg0: {}) {
  throw new Error("Function not implemented.");
}
