"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Enrollment = exports.initializeEnrollmentModel = void 0;
const sequelize_1 = require("sequelize");
class Enrollment extends sequelize_1.Model {
    static associate(models) {
        Enrollment.belongsTo(models.User, { foreignKey: "user_id" });
        Enrollment.belongsTo(models.Discipline, { foreignKey: "discipline_id" });
    }
}
exports.Enrollment = Enrollment;
const initializeEnrollmentModel = (sequelize) => {
    Enrollment.init({
        id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        disciplineTitle: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        classType: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        lessonsCount: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        peopleCount: {
            type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
            allowNull: false,
        },
        enrollmentDate: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: false,
        },
        startTime: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        startDate: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: false,
        },
        userId: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "users",
                key: "id",
            },
        },
    }, {
        sequelize,
        modelName: "Enrollment",
        tableName: "enrollments",
        underscored: true,
        timestamps: true,
    });
    return Enrollment;
};
exports.initializeEnrollmentModel = initializeEnrollmentModel;
