"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = exports.initializeOrderModel = void 0;
const sequelize_1 = require("sequelize");
class Order extends sequelize_1.Model {
    static associate(models) {
        Order.belongsTo(models.User, { foreignKey: "user_id" });
    }
}
exports.Order = Order;
const initializeOrderModel = (sequelize) => {
    Order.init({
        id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        disciplineTitle: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        totalPrice: {
            type: sequelize_1.DataTypes.FLOAT,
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
        modelName: "Order",
        tableName: "orders",
        underscored: true,
        timestamps: true,
    });
    return Order;
};
exports.initializeOrderModel = initializeOrderModel;
