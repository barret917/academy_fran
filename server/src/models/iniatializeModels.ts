import { sequelize } from "../config/databaseConfig";
import { initializeUserModel, User } from "./User";
import { initializeDisciplineModel, Discipline } from "./Discipline";
import { initializeTeacherModel, Teacher } from "./Teacher";
import { initializeQuestionModel, Question } from "./Question";
import { initializeOrderModel, Order } from "./Order";
import EnrollmentModel from "../models/Enrollment";
const { Enrollment, EnrollmentStatus, initializeEnrollmentModel } =
  EnrollmentModel;
import { initializeCertificateModel, Certificate } from "./Certificate";
import { initializeNotificationModel, Notification } from "./Notification";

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
