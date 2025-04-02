"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Notification = exports.initializeNotificationModel = void 0;
const sequelize_1 = require("sequelize");
class Notification extends sequelize_1.Model {
    static associate(models) {
        Notification.belongsTo(models.Teacher, {
            foreignKey: "teacherId",
            as: "teacher",
        });
        Notification.belongsTo(models.User, {
            foreignKey: "userId",
            as: "user",
        });
        Notification.belongsTo(models.Enrollment, {
            foreignKey: "enrollmentId",
            as: "enrollment",
        });
    }
}
exports.Notification = Notification;
const initializeNotificationModel = (sequelize) => {
    Notification.init({
        id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        teacherId: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: true,
            references: {
                model: "teachers",
                key: "id",
            },
            field: "teacher_id",
        },
        userId: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: true,
            references: {
                model: "users",
                key: "id",
            },
            field: "user_id",
        },
        enrollmentId: {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "enrollments",
                key: "id",
            },
            field: "enrollment_id",
        },
        isRead: {
            type: sequelize_1.DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
            field: "is_read",
        },
        type: {
            type: sequelize_1.DataTypes.ENUM("enrollment_created", "enrollment_accepted", "enrollment_rejected", "system"),
            allowNull: false,
            defaultValue: "enrollment_created",
        },
        message: {
            type: sequelize_1.DataTypes.STRING(500),
            allowNull: false,
        },
    }, {
        sequelize,
        modelName: "Notification",
        tableName: "notifications",
        underscored: true,
        timestamps: true,
        validate: {
            eitherTeacherOrUser() {
                if (!this.teacherId && !this.userId) {
                    throw new Error("Notification must have either teacherId or userId");
                }
                if (this.teacherId && this.userId) {
                    throw new Error("Notification cannot have both teacherId and userId");
                }
            },
        },
    });
    return Notification;
};
exports.initializeNotificationModel = initializeNotificationModel;
