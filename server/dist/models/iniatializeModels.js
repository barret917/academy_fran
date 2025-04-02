"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializeModels = void 0;
const config_1 = require("../config/config");
const User_1 = require("./User");
const Discipline_1 = require("./Discipline");
const Teacher_1 = require("./Teacher");
const Question_1 = require("./Question");
const Order_1 = require("./Order");
const Enrollment_1 = require("./Enrollment");
const Certificate_1 = require("./Certificate");
const initializeModels = () => {
    (0, User_1.initializeUserModel)(config_1.sequelize);
    (0, Discipline_1.initializeDisciplineModel)(config_1.sequelize);
    (0, Teacher_1.initializeTeacherModel)(config_1.sequelize);
    (0, Question_1.initializeQuestionModel)(config_1.sequelize);
    (0, Order_1.initializeOrderModel)(config_1.sequelize);
    (0, Enrollment_1.initializeEnrollmentModel)(config_1.sequelize);
    (0, Certificate_1.initializeCertificateModel)(config_1.sequelize);
    const models = {
        User: User_1.User,
        Discipline: Discipline_1.Discipline,
        Teacher: Teacher_1.Teacher,
        Question: Question_1.Question,
        Order: Order_1.Order,
        Enrollment: Enrollment_1.Enrollment,
        Certificate: Certificate_1.Certificate,
    };
    Object.values(models).forEach((model) => {
        if (model.associate) {
            model.associate(models);
        }
    });
};
exports.initializeModels = initializeModels;
