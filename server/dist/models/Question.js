"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Question = exports.initializeQuestionModel = void 0;
const sequelize_1 = require("sequelize");
class Question extends sequelize_1.Model {
}
exports.Question = Question;
const initializeQuestionModel = (sequelize) => {
    Question.init({
        id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        phone: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
    }, {
        sequelize,
        modelName: "Question",
        tableName: "questions",
        underscored: true,
        timestamps: true,
    });
    return Question;
};
exports.initializeQuestionModel = initializeQuestionModel;
