import bcrypt from "bcryptjs";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import { Request, Response } from "express";
import { User } from "../models/User";
import { body, validationResult } from "express-validator";
import { sendEmail } from "../utils/sendEmain";
import { generateTokens } from "../utils/token";

export const register = async (req: Request, res: Response) => {
  await body("email").isEmail().withMessage("Некорректный email").run(req);
  await body("password")
    .isLength({ min: 6 })
    .withMessage("Пароль должен содержать минимум 6 символов")
    .run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { firstName, lastName, birthDate, phone, email, password, role } =
    req.body;

  try {
    let user = await User.findOne({ where: { email } });

    if (user) {
      if (user.isConfirmed) {
        return res.status(400).json({
          success: false,
          message: "Пользователь уже зарегистрирован",
        });
      } else {
        user.confirmationCode = crypto.randomInt(100000, 999999).toString();
        await user.save();
      }
    } else {
      const existingUserByPhone = await User.findOne({ where: { phone } });
      if (existingUserByPhone) {
        return res.status(400).json({
          success: false,
          message: "Этот номер телефона уже используется",
        });
      }

      // const hashedPassword = await bcrypt.hash(password, 10);

      user = await User.create({
        firstName,
        lastName,
        birthDate,
        phone,
        email,
        password: password,
        role: role || "user",
        confirmationCode: crypto.randomInt(100000, 999999).toString(),
        enrolledDisciplineIds: [],
        isConfirmed: false,
      });
    }

    await sendEmail(
      email,
      "Подтверждение регистрации",
      `Ваш код: ${user.confirmationCode}`
    );

    res.status(201).json({ success: true, message: "Код отправлен на email" });
  } catch (error: any) {
    console.error("🔥 Ошибка при регистрации:", error);
    res.status(500).json({
      success: false,
      message: "Ошибка при регистрации",
      error: error.message,
    });
  }
};

export const confirmCode = async (req: Request, res: Response) => {
  await body("email").isEmail().withMessage("Некорректный email").run(req);
  await body("code")
    .isNumeric()
    .isLength({ min: 6, max: 6 })
    .withMessage("Некорректный код")
    .run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { email, code } = req.body;

  try {
    const user = await User.findOne({ where: { email } });

    if (!user || user.confirmationCode !== code) {
      return res.status(400).json({ success: false, message: "Неверный код" });
    }

    user.isConfirmed = true;
    user.confirmationCode = null;
    await user.save();

    res.json({ success: true, message: "Email подтвержден" });
  } catch (error) {
    console.error("Ошибка при подтверждении кода:", error);
    res.status(500).json({ success: false, message: "Ошибка сервера" });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  // Валидация входных данных
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email и пароль обязательны",
    });
  }

  try {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      console.log(`Пользователь с email ${email} не найден`);
      return res.status(401).json({
        success: false,
        message: "Неверный email или пароль",
      });
    }

    console.log(
      `Найден пользователь: ${user.email}, isConfirmed: ${user.isConfirmed}`
    );

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      console.log(`Неверный пароль для пользователя ${email}`);
      return res.status(401).json({
        success: false,
        message: "Неверный email или пароль",
      });
    }
    {
      /*
      if (!user.isConfirmed) {
        console.log(`Email ${email} не подтвержден`);
        return res.status(403).json({
          success: false,
          message: "Email не подтвержден. Пожалуйста, подтвердите ваш email.",
        });
      }
      */
    }

    const payload = {
      id: user.id,
      role: user.role,
      email: user.email,
    };

    const { accessToken, refreshToken } = generateTokens(payload);

    console.log(`Успешный вход для пользователя ${email}`);

    res.json({
      success: true,
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        isConfirmed: user.isConfirmed,
      },
    });
  } catch (error: any) {
    console.error("Ошибка при входе:", error);
    res.status(500).json({
      success: false,
      message: "Внутренняя ошибка сервера",
      error: error.message,
    });
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  await body("email").isEmail().withMessage("Некорректный email").run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { email } = req.body;

  try {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "Пользователь не найден" });
    }

    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET || "8934haw3df72gfad93awd",
      {
        expiresIn: "1h",
      }
    );

    console.log(
      `Ссылка для восстановления пароля: ${process.env.CLIENT_URL}/reset-password/${token}`
    );

    res.json({
      success: true,
      message: "Ссылка для восстановления пароля отправлена на почту",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Ошибка сервера" });
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  await body("password")
    .isLength({ min: 6 })
    .withMessage("Пароль должен содержать минимум 6 символов")
    .run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { token, password } = req.body;

  try {
    const decoded: any = jwt.verify(
      token,
      process.env.JWT_SECRET || "8934haw3df72gfad93awd"
    );

    const user = await User.findByPk(decoded.userId);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "Пользователь не найден" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    await user.save();

    res.json({ success: true, message: "Пароль успешно обновлен" });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Неверный или истекший токен",
    });
  }
};

export const refresh = async (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(401).json({ message: "Нет refresh токена" });
  }

  try {
    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET || "refresh_secret_key"
    ) as { id: number; role: string };

    const payload = { id: decoded.id, role: decoded.role };
    const { accessToken, refreshToken: newRefreshToken } =
      generateTokens(payload);

    res.json({ accessToken, refreshToken: newRefreshToken });
  } catch (error) {
    res.status(403).json({ message: "Невалидный или истёкший refresh токен" });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  // Валидация
  await body("firstName").optional().isString().run(req);
  await body("lastName").optional().isString().run(req);
  await body("phone").optional().isString().run(req);
  await body("birthDate").optional().isISO8601().run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    // Получаем ID пользователя из JWT токена (предполагается, что middleware auth уже добавил user в req)
    const userId = (req as any).user?.id;

    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "Не авторизован" });
    }

    const user = await User.findByPk(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "Пользователь не найден" });
    }

    // Обновляем только те поля, которые пришли в запросе
    const { firstName, lastName, phone, birthDate } = req.body;
    if (firstName !== undefined) user.firstName = firstName;
    if (lastName !== undefined) user.lastName = lastName;
    if (phone !== undefined) user.phone = phone;
    if (birthDate !== undefined) user.birthDate = new Date(birthDate);

    await user.save();

    const userData = user.get();
    const { password, confirmationCode, ...safeUserData } = userData;

    res.json({ success: true, message: "Профиль обновлен", user: userData });
  } catch (error) {
    console.error("Ошибка при обновлении профиля:", error);
    res.status(500).json({ success: false, message: "Ошибка сервера" });
  }
};
