import { NextFunction, Request, Response } from "express";
import EnrollmentModel from "../models/Enrollment.js";
const { Enrollment, EnrollmentStatus } = EnrollmentModel;
import { sequelize } from "../config/databaseConfig.js";
import { Notification } from "../models/Notification.js";
import { Teacher } from "../models/Teacher.js";
import { User } from "../models/User.js";

export const createEnrollment = async (req: Request, res: Response) => {
  const transaction = await sequelize.transaction(); // Начинаем транзакцию

  try {
    // 1. Создаем заявку
    const enrollment = await Enrollment.create(req.body, { transaction });

    // 2. Находим всех преподавателей по disciplineId
    const teachers = await Teacher.findAll({
      where: { disciplineId: req.body.disciplineId },
      transaction,
    });

    // 3. Создаем уведомления для каждого преподавателя
    if (teachers?.length > 0) {
      await Notification.bulkCreate(
        teachers.map((teacher) => ({
          teacherId: teacher.id,
          enrollmentId: enrollment.id,
          isRead: false,
          type: "enrollment_accepted" as "enrollment_accepted",
          message: `Преподаватель принял вашу заявку на курс "`,
        })),
        { transaction }
      );
    }

    // 4. Фиксируем транзакцию
    await transaction.commit();

    // 5. Возвращаем созданную заявку с информацией об уведомлениях
    res.status(201).json({
      ...enrollment.toJSON(),
      notificationsCount: teachers.length,
    });
  } catch (error: any) {
    // Откатываем транзакцию в случае ошибки
    await transaction.rollback();

    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const getAllEnrollments = async (req: Request, res: Response) => {
  try {
    const { status, userId } = req.query;
    const where: any = {};

    if (status) where.status = status;
    if (userId) where.userId = userId;

    const enrollments = await Enrollment.findAll({
      where,
      include: [
        { association: "student" },
        { association: "teacher" },
        { association: "discipline" },
      ],
    });

    res.json(enrollments);
  } catch (error: any) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const getEnrollmentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const enrollment = await Enrollment.findByPk(id, {
      include: [
        { association: "student" },
        { association: "teacher" },
        { association: "discipline" },
        { association: "notifications" },
      ],
    });

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    res.json(enrollment);
  } catch (error: any) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const deleteEnrollment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const enrollment = await Enrollment.findByPk(id);

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    await enrollment.destroy();
    res.status(200).json({ message: "Enrollment deleted successfully" });
  } catch (error: any) {
    res.status(500).json({
      message: "Error deleting enrollment",
      error: error.message,
    });
  }
};

export const payEnrollment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const enrollment = await Enrollment.findByPk(id);

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    // Здесь должна быть логика оплаты
    await enrollment.update({ status: EnrollmentStatus.COMPLETED });

    res.json(enrollment);
  } catch (error: any) {
    res.status(500).json({
      message: "Error processing payment",
      error: error.message,
    });
  }
};

export const acceptEnrollment = async (req: Request, res: Response) => {
  const transaction = await sequelize.transaction();
  try {
    const { id } = req.params;
    const { teacherId } = req.body;

    // Валидация teacherId
    if (!teacherId) {
      await transaction.rollback();
      return res.status(400).json({ message: "Teacher ID is required" });
    }

    // 1. Находим заявку
    const enrollment = await Enrollment.findByPk(id, { transaction });
    if (!enrollment) {
      await transaction.rollback();
      return res.status(404).json({ message: "Enrollment not found" });
    }

    // 2. Проверяем, что заявка еще не принята
    if (enrollment.status === EnrollmentStatus.ACCEPTED) {
      await transaction.rollback();
      return res.status(400).json({ message: "Enrollment already accepted" });
    }

    // 3. Обновляем заявку
    await enrollment.update(
      {
        status: EnrollmentStatus.ACCEPTED,
        teacherId,
      },
      { transaction }
    );

    // 4. Обновляем данные пользователя
    const user = await User.findByPk(enrollment.userId, { transaction });
    if (user) {
      // Инициализируем массивы, если они null/undefined
      user.enrolledDisciplineIds = user.enrolledDisciplineIds || [];
      user.teachers = user.teachers || [];

      // Добавляем disciplineId, если его еще нет
      if (!user.enrolledDisciplineIds.includes(enrollment.disciplineId)) {
        user.enrolledDisciplineIds = [
          ...user.enrolledDisciplineIds,
          enrollment.disciplineId,
        ];
      }

      // Добавляем teacherId, если его еще нет
      if (!user.teachers.includes(teacherId)) {
        user.teachers = [...user.teachers, teacherId];
      }

      await user.save({ transaction });
    }

    await transaction.commit();
    res.json(enrollment);
  } catch (error: any) {
    await transaction.rollback();
    console.error("Error in acceptEnrollment:", error);
    res.status(500).json({
      message: "Error accepting enrollment",
      error: error.message,
    });
  }
};
