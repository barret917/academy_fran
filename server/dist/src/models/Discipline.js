"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Discipline = exports.initializeDisciplineModel = void 0;
// models/Discipline.ts
const sequelize_1 = require("sequelize");
class Discipline extends sequelize_1.Model {
}
exports.Discipline = Discipline;
const initializeDisciplineModel = (sequelize) => {
    Discipline.init({
        id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        mainImage: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        duration: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: sequelize_1.DataTypes.TEXT,
            allowNull: false,
        },
        benefits: {
            type: sequelize_1.DataTypes.JSON,
            allowNull: false,
        },
        images: {
            type: sequelize_1.DataTypes.JSON,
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
        modelName: 'Discipline',
        tableName: 'disciplines',
        underscored: true,
        timestamps: true,
    });
    return Discipline;
};
exports.initializeDisciplineModel = initializeDisciplineModel;
