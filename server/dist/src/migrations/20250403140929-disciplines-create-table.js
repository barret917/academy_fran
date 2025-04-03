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
            yield queryInterface.createTable("disciplines", {
                id: {
                    type: Sequelize.INTEGER,
                    allowNull: false,
                    autoIncrement: true,
                    primaryKey: true,
                },
                images: {
                    type: Sequelize.JSON, // JSON
                    allowNull: false,
                    defaultValue: [],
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
                benefits: {
                    type: Sequelize.JSON, // JSON
                    allowNull: false,
                    defaultValue: [],
                },
                price_group: {
                    type: Sequelize.DOUBLE, // double precision
                    allowNull: false,
                },
                price_individual: {
                    type: Sequelize.DOUBLE, // double precision
                    allowNull: false,
                },
                price_course: {
                    type: Sequelize.DOUBLE, // double precision
                    allowNull: false,
                },
                name: {
                    type: Sequelize.STRING, // character varying
                    allowNull: false,
                },
                main_image: {
                    type: Sequelize.STRING, // character varying
                    allowNull: false,
                },
                duration: {
                    type: Sequelize.STRING, // character varying
                    allowNull: false,
                },
                description: {
                    type: Sequelize.TEXT, // text
                    allowNull: false,
                },
            });
        });
    },
    down(queryInterface, Sequelize) {
        return __awaiter(this, void 0, void 0, function* () {
            yield queryInterface.dropTable("disciplines");
        });
    },
};
