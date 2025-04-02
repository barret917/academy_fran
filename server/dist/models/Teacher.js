"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Teacher = exports.initializeTeacherModel = void 0;
const sequelize_1 = require("sequelize");
class Teacher extends sequelize_1.Model {
    static associate(models) {
        Teacher.belongsTo(models.Discipline, {
            foreignKey: "discipline_id",
        });
    }
}
exports.Teacher = Teacher;
const initializeTeacherModel = (sequelize) => {
    Teacher.init({
        id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        disciplineId: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "disciplines",
                key: "id",
            },
        },
        name: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        achievements: {
            type: sequelize_1.DataTypes.TEXT,
            allowNull: true,
        },
        description: {
            type: sequelize_1.DataTypes.TEXT,
            allowNull: false,
        },
    }, {
        sequelize,
        modelName: "Teacher",
        tableName: "teachers",
        underscored: true,
        timestamps: true,
    });
    return Teacher;
};
exports.initializeTeacherModel = initializeTeacherModel;
