"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
var EnrollmentStatus;
(function (EnrollmentStatus) {
    EnrollmentStatus["PENDING"] = "pending";
    EnrollmentStatus["ACCEPTED"] = "accepted";
    EnrollmentStatus["REJECTED"] = "rejected";
    EnrollmentStatus["COMPLETED"] = "completed";
    EnrollmentStatus["CANCELLED"] = "cancelled";
})(EnrollmentStatus || (EnrollmentStatus = {}));
class Enrollment extends sequelize_1.Model {
    static associate(models) {
        Enrollment.belongsTo(models.User, {
            foreignKey: "user_id",
            as: "student",
        });
        Enrollment.belongsTo(models.Teacher, {
            foreignKey: "teacher_id",
            as: "teacher",
        });
        Enrollment.belongsTo(models.Discipline, {
            foreignKey: "discipline_id",
            as: "discipline",
        });
        Enrollment.hasMany(models.Notification, {
            foreignKey: "enrollment_id",
            as: "notifications",
        });
    }
    static createEnrollment(data, sequelize) {
        return __awaiter(this, void 0, void 0, function* () {
            const transaction = yield sequelize.transaction();
            try {
                const enrollment = yield Enrollment.create(data, { transaction });
                const teachers = yield sequelize.models.Teacher.findAll({
                    where: { disciplineId: data.disciplineId },
                    transaction,
                });
                if (teachers.length > 0) {
                    yield sequelize.models.Notification.bulkCreate(teachers.map((teacher) => ({
                        teacherId: teacher.id,
                        enrollmentId: enrollment.id,
                        isRead: false,
                    })), { transaction });
                }
                yield transaction.commit();
                return enrollment;
            }
            catch (error) {
                yield transaction.rollback();
                throw error;
            }
        });
    }
    static acceptEnrollment(id, teacherId, sequelize) {
        return __awaiter(this, void 0, void 0, function* () {
            const transaction = yield sequelize.transaction();
            try {
                const enrollment = yield Enrollment.findByPk(id, { transaction });
                if (!enrollment)
                    throw new Error("Enrollment not found");
                yield enrollment.update({
                    status: EnrollmentStatus.ACCEPTED,
                    teacherId,
                }, { transaction });
                yield sequelize.models.Notification.destroy({
                    where: {
                        enrollmentId: id,
                        teacherId: { [sequelize_1.Op.not]: teacherId },
                    },
                    transaction,
                });
                yield transaction.commit();
                return enrollment;
            }
            catch (error) {
                yield transaction.rollback();
                throw error;
            }
        });
    }
}
const initializeEnrollmentModel = (sequelize) => {
    Enrollment.init({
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
            field: "discipline_id",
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
            field: "user_id",
        },
        status: {
            type: sequelize_1.DataTypes.ENUM(EnrollmentStatus.PENDING, EnrollmentStatus.ACCEPTED, EnrollmentStatus.REJECTED, EnrollmentStatus.COMPLETED, EnrollmentStatus.CANCELLED),
            allowNull: false,
            defaultValue: EnrollmentStatus.PENDING,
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
    }, {
        sequelize,
        modelName: "Enrollment",
        tableName: "enrollments",
        underscored: true,
        timestamps: true,
    });
    return Enrollment;
};
// Экспортируем как единый объект
exports.default = {
    initializeEnrollmentModel,
    Enrollment,
    EnrollmentStatus,
};
