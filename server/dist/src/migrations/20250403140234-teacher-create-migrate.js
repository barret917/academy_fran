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
            yield queryInterface.createTable("teachers", {
                id: {
                    type: Sequelize.INTEGER,
                    primaryKey: true,
                    autoIncrement: true,
                },
                user_id: {
                    type: Sequelize.INTEGER,
                    allowNull: false,
                    references: {
                        model: "users",
                        key: "id",
                    },
                    onUpdate: "CASCADE",
                    onDelete: "CASCADE",
                },
                discipline_id: {
                    type: Sequelize.INTEGER,
                    allowNull: true,
                    references: {
                        model: "disciplines",
                        key: "id",
                    },
                    onUpdate: "CASCADE",
                    onDelete: "SET NULL",
                },
                name: {
                    type: Sequelize.STRING,
                    allowNull: false,
                },
                description: {
                    type: Sequelize.TEXT,
                    allowNull: false,
                },
                email: {
                    type: Sequelize.STRING,
                    allowNull: true,
                    validate: {
                        isEmail: true,
                    },
                },
                phone: {
                    type: Sequelize.STRING,
                    allowNull: true,
                },
                photo: {
                    type: Sequelize.STRING,
                    allowNull: true,
                },
                students: {
                    type: Sequelize.ARRAY(Sequelize.INTEGER),
                    allowNull: true,
                    defaultValue: [],
                },
                achievements: {
                    type: Sequelize.ARRAY(Sequelize.STRING),
                    allowNull: true,
                    defaultValue: [],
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
            });
            // Добавляем индексы
            yield queryInterface.addIndex("teachers", ["user_id"], {
                unique: true,
                name: "teachers_user_id_unique",
            });
            yield queryInterface.addIndex("teachers", ["email"], {
                unique: true,
                where: { email: { [Sequelize.Op.ne]: null } },
                name: "teachers_email_unique",
            });
            // Добавляем триггер для автоматического обновления updated_at
            yield queryInterface.sequelize.query(`
      CREATE OR REPLACE FUNCTION update_teachers_updated_at()
      RETURNS TRIGGER AS $$
      BEGIN
        NEW.updated_at = NOW();
        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;

      CREATE TRIGGER trigger_update_teachers_updated_at
      BEFORE UPDATE ON teachers
      FOR EACH ROW
      EXECUTE FUNCTION update_teachers_updated_at();
    `);
        });
    },
    down(queryInterface, Sequelize) {
        return __awaiter(this, void 0, void 0, function* () {
            // Удаляем триггер сначала
            yield queryInterface.sequelize.query(`
      DROP TRIGGER IF EXISTS trigger_update_teachers_updated_at ON teachers;
      DROP FUNCTION IF EXISTS update_teachers_updated_at();
    `);
            // Удаляем таблицу
            yield queryInterface.dropTable("teachers");
        });
    },
};
