"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Teacher = exports.initializeTeacherModel = void 0;
const sequelize_1 = require("sequelize");
class Teacher extends sequelize_1.Model {
    static associate(models) {
        Teacher.belongsTo(models.Discipline, {
            foreignKey: "discipline_id",
            as: "discipline",
        });
        Teacher.belongsTo(models.User, {
            foreignKey: "user_id",
            as: "user",
        });
        Teacher.hasMany(models.Enrollment, {
            foreignKey: "teacher_id",
            as: "enrollments",
        });
        Teacher.hasMany(models.Notification, {
            foreignKey: "teacher_id",
            as: "notifications",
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
        userId: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "users",
                key: "id",
            },
            field: "user_id",
        },
        disciplineId: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "disciplines",
                key: "id",
            },
            field: "discipline_id",
        },
        name: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        achievements: {
            type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.STRING),
            allowNull: true,
        },
        description: {
            type: sequelize_1.DataTypes.TEXT,
            allowNull: false,
        },
        phone: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        students: {
            type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
            allowNull: true,
        },
        photo: {
            type: sequelize_1.DataTypes.STRING(2048),
            allowNull: true,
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
