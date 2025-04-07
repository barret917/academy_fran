import { Request, Response } from "express";
import { Teacher } from "../models/Teacher";
import { Notification } from "../models/Notification";
import { v4 as uuidv4 } from "uuid";
import { User } from "../models/User";
import { sendEmail } from "../utils/sendEmain";
import EnrollmentModel from "../models/Enrollment";
import { Discipline } from "../models/Discipline";
const { Enrollment, EnrollmentStatus } = EnrollmentModel;

export const getAllTeachers = async (req: Request, res: Response) => {
  try {
    const teachers = await Teacher.findAll({
      include: [
        { association: "discipline" },
        { association: "enrollments" },

        { association: "notifications" },
      ],
    });

    res.status(200).json(teachers);
  } catch (error: any) {
    console.error("Ошибка при получении преподавателей:", error);
    res.status(500).json({
      message: "Ошибка при получении преподавателей",
      error: error.message,
    });
  }
};

export const getTeacherById = async (req: Request, res: Response) => {
  try {
    const teacher = await Teacher.findByPk(req.params.id, {
      include: [
        { association: "discipline" },
        {
          association: "enrollments",
          include: [{ association: "student" }],
        },
        {
          association: "notifications",
          include: [{ association: "enrollment" }],
        },
      ],
    });

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.json(teacher);
  } catch (error: any) {
    res.status(500).json({
      message: "Error getting teacher",
      error: error.message,
    });
  }
};

export const getTeacherNotifications = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { isRead } = req.query;

    const where: any = { teacherId: id };
    if (isRead) where.isRead = isRead === "true";

    const notifications = await Notification.findAll({
      where,
      include: [
        {
          association: "enrollment",
          include: [{ association: "student" }, { association: "discipline" }],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.json(notifications);
  } catch (error: any) {
    res.status(500).json({
      message: "Error getting notifications",
      error: error.message,
    });
  }
};

export const markNotificationAsRead = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const notification = await Notification.findByPk(id);

    if (!notification) {
      return res.status(404).json({ message: "Notification not found" });
    }

    await notification.update({ isRead: true });
    res.json(notification);
  } catch (error: any) {
    res.status(500).json({
      message: "Error updating notification",
      error: error.message,
    });
  }
};

const generateTempPassword = () => {
  return uuidv4().replace(/-/g, "").substring(0, 10); // Пример: "a1b2c3d4e5"
};

export const createTeacherWithUser = async (req: Request, res: Response) => {
  try {
    const {
      name,
      email,
      phone,
      disciplineId,
      description,
      achievements,
      photo,
    } = req.body;

    // 1. Создаем пользователя
    const tempPassword = generateTempPassword();
    const [firstName, ...lastNameParts] = name.split(" ");
    const lastName = lastNameParts.join(" ") || "";

    const user = await User.create({
      firstName,
      lastName,
      email,
      birthDate: undefined,
      phone,
      password: tempPassword, // Пароль должен быть захэширован в хуке beforeCreate
      role: "teacher",
      isConfirmed: true, // Пропускаем подтверждение email для учителей
      enrolledDisciplineIds: [],
      teachers: [],
    });

    const teacher = await Teacher.create({
      userId: user.id,
      name,
      email,
      phone,
      disciplineId,
      description,
      achievements,
      photo,
      students: [],
    });

    const emailSubject = "Ваши учетные данные для Frantsuz Academy";
    const emailText =
      `Здравствуйте, ${name}!\n\n` +
      `Вы были зарегистрированы как преподаватель в Frantsuz Academy.\n\n` +
      `Ваши данные для входа:\n` +
      `Email: ${email}\n` +
      `Пароль: ${tempPassword}\n\n` +
      `Рекомендуем сменить пароль после первого входа.\n\n` +
      `С уважением,\nКоманда Frantsuz Academy`;

    await sendEmail(email, emailSubject, emailText);

    res.status(201).json(teacher);
  } catch (error) {
    console.error("Error creating teacher:", error);
    res.status(500).json({ message: "Не удалось создать преподавателя" });
  }
};

export const createTeacher = async (req: Request, res: Response) => {
  try {
    const {
      disciplineId,
      name,
      achievements,
      description,
      phone,
      email,
      students,
      photo,
      userId,
    } = req.body;

    const achievementsArray = Array.isArray(achievements) ? achievements : [];

    const teacher = await Teacher.create({
      disciplineId,
      name,
      achievements: achievementsArray,
      description,
      phone,
      email,
      students,
      photo,
      userId,
    });

    res.status(201).json(teacher);
  } catch (error: any) {
    res.status(500).json({
      message: "Error creating teacher",
      error: error.message,
    });
  }
};

export const updateTeacher = async (req: Request, res: Response) => {
  try {
    const teacher = await Teacher.findByPk(req.params.id);
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    await teacher.update(req.body);
    res.json(teacher);
  } catch (error: any) {
    res.status(500).json({
      message: "Error updating teacher",
      error: error.message,
    });
  }
};

export const deleteTeacher = async (req: Request, res: Response) => {
  try {
    const teacher = await Teacher.findByPk(req.params.id);
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    await teacher.destroy();
    res.json({ succes: true });
  } catch (error: any) {
    res.status(500).json({
      message: "Error deleting teacher",
      error: error.message,
    });
  }
};

export const getTeacherEnrollments = async (req: Request, res: Response) => {
  try {
    const { teacherId } = req.params;
    const { status } = req.query;

    console.log(`Fetching enrollments for teacherId: ${teacherId}`); // Логирование

    // Проверяем существование преподавателя
    const teacher = await Teacher.findByPk(teacherId, {
      attributes: ["id", "disciplineId"],
    });

    if (!teacher) {
      console.log(`Teacher not found with id: ${teacherId}`); // Логирование
      return res.status(404).json({ message: "Преподаватель не найден" });
    }

    // Ищем заявки
    const whereCondition: any = {
      teacherId: teacher.id, // Используем teacher.id для явного указания
      ...(status && { status }), // Добавляем статус, если он указан
    };

    console.log("Where condition:", whereCondition); // Логирование

    const enrollments = await Enrollment.findAll({
      where: whereCondition,
      include: [
        {
          model: User,
          as: "student",
          attributes: ["id", "firstName", "lastName"],
        },
        {
          model: Discipline,
          as: "discipline",
          attributes: ["id", "name"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    console.log(`Found ${enrollments.length} enrollments`); // Логирование

    res.json({
      teacherId: teacher.id,
      disciplineId: teacher.disciplineId,
      enrollments,
      total: enrollments.length,
    });
  } catch (error: any) {
    console.error("Error in getTeacherEnrollments:", error); // Логирование
    res.status(500).json({
      message: "Ошибка при получении заявок преподавателя",
      error: error.message,
    });
  }
};
