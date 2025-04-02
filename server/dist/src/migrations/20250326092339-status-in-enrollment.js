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
        yield queryInterface.addColumn("enrollments", "status", {
            type: sequelize_1.DataTypes.ENUM("pending", "accepted", "rejected", "completed", "cancelled"),
            allowNull: false,
            defaultValue: "pending",
        });
        // Если нужно добавить teacher_id как внешний ключ
        yield queryInterface.addColumn("enrollments", "teacher_id", {
            type: sequelize_1.DataTypes.INTEGER,
            allowNull: true,
            references: {
                model: "users",
                key: "id",
            },
        });
    }),
    down: (queryInterface) => __awaiter(void 0, void 0, void 0, function* () {
        yield queryInterface.removeColumn("enrollments", "status");
        yield queryInterface.removeColumn("enrollments", "teacher_id");
        // Удаляем ENUM тип
        yield queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_enrollments_status";');
    }),
};
