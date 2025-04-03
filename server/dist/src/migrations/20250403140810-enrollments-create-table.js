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
module.exports = {
    up(queryInterface, Sequelize) {
        return __awaiter(this, void 0, void 0, function* () {
            yield queryInterface.createTable("enrollments", {
                id: {
                    type: Sequelize.INTEGER,
                    allowNull: false,
                    autoIncrement: true,
                    primaryKey: true,
                },
                teacher_id: {
                    type: Sequelize.INTEGER,
                    allowNull: true,
                },
                discipline_id: {
                    type: Sequelize.INTEGER,
                    allowNull: true,
                },
                status: {
                    type: Sequelize.ENUM("pending"), // USER-DEFINED (enum)
                    allowNull: false,
                },
                lessons_count: {
                    type: Sequelize.INTEGER,
                    allowNull: false,
                },
                people_count: {
                    type: Sequelize.ARRAY(Sequelize.INTEGER), // Массив чисел
                    allowNull: false,
                },
                enrollment_date: {
                    type: Sequelize.DATE,
                    allowNull: false,
                },
                start_date: {
                    type: Sequelize.DATE,
                    allowNull: false,
                },
                user_id: {
                    type: Sequelize.INTEGER,
                    allowNull: true,
                },
                created_at: {
                    type: Sequelize.DATE,
                    allowNull: false,
                    defaultValue: Sequelize.fn("NOW"),
                },
                updated_at: {
                    type: Sequelize.DATE,
                    allowNull: false,
                    defaultValue: Sequelize.fn("NOW"),
                },
                discipline_title: {
                    type: Sequelize.STRING, // character varying
                    allowNull: false,
                },
                class_type: {
                    type: Sequelize.STRING, // character varying
                    allowNull: false,
                },
                start_time: {
                    type: Sequelize.STRING, // character varying
                    allowNull: false,
                },
            });
        });
    },
    down(queryInterface, Sequelize) {
        return __awaiter(this, void 0, void 0, function* () {
            yield queryInterface.dropTable("enrollments");
        });
    },
};
