import { Request, Response } from "express";
import { body, validationResult } from "express-validator";
import { User } from "../models/User";
import bcrypt from "bcryptjs";

export const getProfile = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Не авторизован" });
      return;
    }

    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password", "confirmationCode"] },
    });

    if (!user) {
      res
        .status(404)
        .json({ success: false, message: "Пользователь не найден" });
      return;
    }

    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: "Ошибка сервера" });
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Не авторизован" });
      return;
    }

    const user = await User.findByPk(req.user.id);
    if (!user) {
      res
        .status(404)
        .json({ success: false, message: "Пользователь не найден" });
      return;
    }

    const { firstName, lastName, phone, birthDate } = req.body;
    if (firstName) user.firstName = firstName;
    if (lastName) user.lastName = lastName;
    if (phone) user.phone = phone;
    if (birthDate) user.birthDate = new Date(birthDate);

    await user.save();

    res.json({ success: true, message: "Профиль обновлен", user });
  } catch (error) {
    console.error("Ошибка при обновлении профиля:", error);
    res.status(500).json({ success: false, message: "Ошибка сервера" });
  }
};

export const changePassword = async (req: Request, res: Response) => {
  await body("oldPassword").isString().run(req);
  await body("newPassword").isLength({ min: 6 }).run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const userId = (req as any).user.id;
    const { oldPassword, newPassword } = req.body;

    const user = await User.findByPk(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "Пользователь не найден" });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Неверный пароль" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ success: true, message: "Пароль успешно изменён" });
  } catch (error) {
    console.error("🔥 Ошибка при смене пароля:", error);
    res.status(500).json({ success: false, message: "Ошибка сервера" });
  }
};

export const getAllStudents = async (req: Request, res: Response): Promise<any> => {
  try {
    const students = await User.findAll({
      where: { role: 'user' },
      attributes: {
        exclude: [
          'password',
          'confirmationCode',
          'isConfirmed',
          'created_at',
          'updated_at',
        ],
      },
      order: [['lastName', 'ASC']],
    });

    return res.json(students);
  } catch (error) {
    console.error('Не удалось получить всех студентов', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const deleteStudent = async (req: Request, res: Response): Promise<any> => {
  try {
    const { id } = req.params;
    const student = await User.findByPk(id);
    if (!student) return res.status(404).json({ error: 'Студент не найден' });
    await student.destroy();
    return res.status(200).json({ success: true });
  } catch (error) {
    return res.status(500).json({ message: 'Interval Server Error' });
  }
};