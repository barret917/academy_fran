"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Certificate = exports.initializeCertificateModel = void 0;
const sequelize_1 = require("sequelize");
class Certificate extends sequelize_1.Model {
    static associate(models) {
        Certificate.belongsTo(models.User, { foreignKey: "user_id" });
    }
}
exports.Certificate = Certificate;
const initializeCertificateModel = (sequelize) => {
    Certificate.init({
        id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        title: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        downloadLink: {
            type: sequelize_1.DataTypes.STRING,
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
        modelName: "Certificate",
        tableName: "certificates",
        underscored: true,
        timestamps: true,
    });
    return Certificate;
};
exports.initializeCertificateModel = initializeCertificateModel;
