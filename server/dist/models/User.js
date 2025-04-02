"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = exports.initializeUserModel = void 0;
const sequelize_1 = require("sequelize");
class User extends sequelize_1.Model {
    static associate(models) {
        User.hasMany(models.Enrollment, { foreignKey: "user_id" });
        User.hasMany(models.Certificate, { foreignKey: "user_id" });
        User.hasMany(models.Order, { foreignKey: "user_id" });
    }
}
exports.User = User;
const initializeUserModel = (sequelize) => {
    User.init({
        id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        firstName: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        lastName: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        birthDate: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: false,
        },
        phone: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        password: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        enrolledDisciplineIds: {
            type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
            allowNull: false,
            defaultValue: [],
        },
        role: {
            type: sequelize_1.DataTypes.ENUM("user", "admin"),
            defaultValue: "user",
        },
        confirmationCode: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: true,
        },
        isConfirmed: {
            type: sequelize_1.DataTypes.BOOLEAN,
            defaultValue: false,
        },
    }, {
        sequelize,
        modelName: "User",
        tableName: "users",
        timestamps: true,
    });
    return User;
};
exports.initializeUserModel = initializeUserModel;
