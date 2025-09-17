import { sequelize } from "../config/databaseConfig.js";
import { initializeUserModel, User } from "./User.js";
import { initializeDisciplineModel, Discipline } from "./Discipline.js";
import { initializeTeacherModel, Teacher } from "./Teacher.js";
import { initializeQuestionModel, Question } from "./Question.js";
import { initializeOrderModel, Order } from "./Order.js";
import EnrollmentModel from "../models/Enrollment.js";
const { Enrollment, EnrollmentStatus, initializeEnrollmentModel } =
  EnrollmentModel;
import { initializeCertificateModel, Certificate } from "./Certificate.js";
import { initializeNotificationModel, Notification } from "./Notification.js";

export const initializeModels = () => {
  initializeUserModel(sequelize);
  initializeDisciplineModel(sequelize);
  initializeTeacherModel(sequelize);
  initializeQuestionModel(sequelize);
  initializeOrderModel(sequelize);
  initializeEnrollmentModel(sequelize);
  initializeCertificateModel(sequelize);
  initializeNotificationModel(sequelize);

  const models = {
    User,
    Discipline,
    Teacher,
    Question,
    Order,
    Enrollment,
    Certificate,
    Notification,
    EnrollmentStatus, // Добавляем enum статусов в экспорт
  };

  // Установка связей между моделями
  Object.values(models).forEach((model: any) => {
    if (model.associate) {
      model.associate(models);
    }
  });

  return models;
};

export type Models = ReturnType<typeof initializeModels>;
