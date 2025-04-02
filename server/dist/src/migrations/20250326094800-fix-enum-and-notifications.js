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
module.exports = {
    up: (queryInterface) => __awaiter(void 0, void 0, void 0, function* () {
        // Проверяем существование типа enum перед созданием
        const enumExists = yield queryInterface.sequelize.query(`SELECT 1 FROM pg_type WHERE typname = 'enum_enrollments_status'`, { type: queryInterface.sequelize.QueryTypes.SELECT });
        if (enumExists.length === 0) {
            yield queryInterface.sequelize.query("CREATE TYPE \"enum_enrollments_status\" AS ENUM('pending', 'accepted', 'rejected', 'completed', 'cancelled')");
        }
        // Добавляем статус в enrollments (если столбец еще не существует)
        const tableDescription = yield queryInterface.describeTable("enrollments");
        if (!tableDescription.status) {
            yield queryInterface.addColumn("enrollments", "status", {
                type: sequelize_1.DataTypes.ENUM("pending", "accepted", "rejected", "completed", "cancelled"),
                allowNull: false,
                defaultValue: "pending",
            });
        }
        // Меняем teacher_id на ссылку на таблицу teachers (если внешний ключ еще не изменен)
        try {
            yield queryInterface.removeConstraint("enrollments", "enrollments_teacher_id_fkey");
        }
        catch (e) {
            // Ошибка означает что ограничение уже удалено или не существует
        }
        yield queryInterface.changeColumn("enrollments", "teacher_id", {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: true,
            references: {
                model: "teachers",
                key: "id",
            },
            onUpdate: "CASCADE",
            onDelete: "SET NULL",
        });
        // Добавляем discipline_id в enrollments (если столбец еще не существует)
        if (!tableDescription.discipline_id) {
            yield queryInterface.addColumn("enrollments", "discipline_id", {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: "disciplines",
                    key: "id",
                },
            });
        }
        // Создаем таблицу notifications (если она еще не существует)
        const tables = yield queryInterface.showAllTables();
        if (!tables.includes("notifications")) {
            yield queryInterface.createTable("notifications", {
                id: {
                    type: sequelize_1.DataTypes.INTEGER,
                    primaryKey: true,
                    autoIncrement: true,
                },
                teacher_id: {
                    type: sequelize_1.DataTypes.INTEGER,
                    allowNull: false,
                    references: {
                        model: "teachers",
                        key: "id",
                    },
                },
                enrollment_id: {
                    type: sequelize_1.DataTypes.INTEGER,
                    allowNull: false,
                    references: {
                        model: "enrollments",
                        key: "id",
                    },
                },
                is_read: {
                    type: sequelize_1.DataTypes.BOOLEAN,
                    allowNull: false,
                    defaultValue: false,
                },
                created_at: {
                    type: sequelize_1.DataTypes.DATE,
                    allowNull: false,
                    defaultValue: sequelize_1.DataTypes.NOW,
                },
                updated_at: {
                    type: sequelize_1.DataTypes.DATE,
                    allowNull: false,
                    defaultValue: sequelize_1.DataTypes.NOW,
                },
            });
            yield queryInterface.addIndex("notifications", ["teacher_id", "is_read"]);
        }
    }),
    down: (queryInterface) => __awaiter(void 0, void 0, void 0, function* () {
        // Удаляем таблицу notifications если она существует
        const tables = yield queryInterface.showAllTables();
        if (tables.includes("notifications")) {
            yield queryInterface.dropTable("notifications");
        }
        // Удаляем столбцы если они существуют
        const tableDescription = yield queryInterface.describeTable("enrollments");
        if (tableDescription.status) {
            yield queryInterface.removeColumn("enrollments", "status");
        }
        if (tableDescription.discipline_id) {
            yield queryInterface.removeColumn("enrollments", "discipline_id");
        }
        // Возвращаем teacher_id как ссылку на users если ограничение было изменено
        try {
            yield queryInterface.removeConstraint("enrollments", "enrollments_teacher_id_fkey");
            yield queryInterface.changeColumn("enrollments", "teacher_id", {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: "users",
                    key: "id",
                },
            });
        }
        catch (e) {
            console.error("Error reverting teacher_id reference:", e);
        }
        // Удаляем тип enum если он существует
        const enumExists = yield queryInterface.sequelize.query(`SELECT 1 FROM pg_type WHERE typname = 'enum_enrollments_status'`, { type: queryInterface.sequelize.QueryTypes.SELECT });
        if (enumExists.length > 0) {
            yield queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_enrollments_status";');
        }
    }),
};
