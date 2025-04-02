"use strict";
// Файл: migrations/XXXXXX-update-notifications-table.ts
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
    up(queryInterface, Sequelize) {
        return __awaiter(this, void 0, void 0, function* () {
            // Добавляем новые столбцы
            yield queryInterface.addColumn("notifications", "user_id", {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: "users",
                    key: "id",
                },
            });
            yield queryInterface.addColumn("notifications", "type", {
                type: Sequelize.ENUM("enrollment_created", "enrollment_accepted", "enrollment_rejected", "system"),
                allowNull: false,
                defaultValue: "enrollment_created",
            });
            yield queryInterface.addColumn("notifications", "message", {
                type: Sequelize.STRING(500),
                allowNull: false,
                defaultValue: "",
            });
            // Делаем teacher_id nullable
            yield queryInterface.changeColumn("notifications", "teacher_id", {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: "teachers",
                    key: "id",
                },
            });
            // Добавляем проверочное ограничение
            yield queryInterface.sequelize.query(`
      ALTER TABLE notifications
      ADD CONSTRAINT check_notification_recipient
      CHECK (
        (teacher_id IS NOT NULL AND user_id IS NULL) OR
        (teacher_id IS NULL AND user_id IS NOT NULL)
      )
    `);
        });
    },
    down(queryInterface, Sequelize) {
        return __awaiter(this, void 0, void 0, function* () {
            // Удаляем ограничение
            yield queryInterface.sequelize.query(`
      ALTER TABLE notifications
      DROP CONSTRAINT check_notification_recipient
    `);
            // Удаляем добавленные столбцы
            yield queryInterface.removeColumn("notifications", "user_id");
            yield queryInterface.removeColumn("notifications", "type");
            yield queryInterface.removeColumn("notifications", "message");
            // Возвращаем teacher_id обратно к not null
            yield queryInterface.changeColumn("notifications", "teacher_id", {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: "teachers",
                    key: "id",
                },
            });
        });
    },
};
