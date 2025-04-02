"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Discipline = exports.initializeDisciplineModel = void 0;
const sequelize_1 = require("sequelize");
class Discipline extends sequelize_1.Model {
    static associate(models) {
        Discipline.belongsToMany(models.User, {
            through: "UserDisciplines",
            foreignKey: "discipline_id",
        });
        Discipline.hasMany(models.Teacher, { foreignKey: "discipline_id" });
    }
}
exports.Discipline = Discipline;
const initializeDisciplineModel = (sequelize) => {
    Discipline.init({
        id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        title: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        image: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        duration: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
        },
        description: {
            type: sequelize_1.DataTypes.TEXT,
            allowNull: false,
        },
        priceGroup: {
            type: sequelize_1.DataTypes.FLOAT,
            allowNull: false,
        },
        priceIndividual: {
            type: sequelize_1.DataTypes.FLOAT,
            allowNull: false,
        },
        priceCourse: {
            type: sequelize_1.DataTypes.FLOAT,
            allowNull: false,
        },
    }, {
        sequelize,
        modelName: "Discipline",
        tableName: "disciplines",
        underscored: true,
        timestamps: true,
    });
    return Discipline;
};
exports.initializeDisciplineModel = initializeDisciplineModel;
