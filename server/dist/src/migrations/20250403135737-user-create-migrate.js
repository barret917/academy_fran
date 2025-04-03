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
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    up(queryInterface, Sequelize) {
        return __awaiter(this, void 0, void 0, function* () {
            yield queryInterface.createTable("users", {
                id: {
                    type: Sequelize.INTEGER,
                    primaryKey: true,
                    autoIncrement: true,
                },
                email: {
                    type: Sequelize.STRING,
                    allowNull: false,
                    unique: true,
                },
                password: {
                    type: Sequelize.STRING,
                    allowNull: false,
                },
                phone: {
                    type: Sequelize.STRING,
                    allowNull: false,
                    unique: true,
                },
                confirmation_code: {
                    type: Sequelize.STRING,
                    allowNull: true,
                },
                last_name: {
                    type: Sequelize.STRING,
                    allowNull: false,
                },
                first_name: {
                    type: Sequelize.STRING,
                    allowNull: false,
                },
                birth_date: {
                    type: Sequelize.DATE,
                    allowNull: true,
                },
                is_confirmed: {
                    type: Sequelize.BOOLEAN,
                    allowNull: true,
                    defaultValue: false,
                },
                created_at: {
                    type: Sequelize.DATE,
                    allowNull: false,
                    defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
                },
                updated_at: {
                    type: Sequelize.DATE,
                    allowNull: false,
                    defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
                },
                role: {
                    type: Sequelize.ENUM("user", "admin", "teacher", "student"),
                    allowNull: true,
                    defaultValue: "user",
                },
                enrolled_discipline_ids: {
                    type: Sequelize.ARRAY(Sequelize.INTEGER),
                    allowNull: false,
                    defaultValue: [],
                },
                teachers: {
                    type: Sequelize.ARRAY(Sequelize.INTEGER),
                    allowNull: true,
                    defaultValue: [],
                },
            });
            // Добавляем индексы
            yield queryInterface.addIndex("users", ["email"], {
                unique: true,
                name: "users_email_unique",
            });
            yield queryInterface.addIndex("users", ["phone"], {
                unique: true,
                name: "users_phone_unique",
            });
        });
    },
    down(queryInterface, Sequelize) {
        return __awaiter(this, void 0, void 0, function* () {
            // Удаляем таблицу и тип ENUM
            yield queryInterface.dropTable("users");
            // Удаляем тип ENUM (для PostgreSQL)
            yield queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_users_role";');
        });
    },
};
