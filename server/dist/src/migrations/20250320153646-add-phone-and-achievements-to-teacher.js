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
    up: (queryInterface, Sequelize) => __awaiter(void 0, void 0, void 0, function* () {
        // Проверяем, существует ли столбец phone
        const tableDefinition = yield queryInterface.describeTable("teachers");
        if (!tableDefinition.phone) {
            yield queryInterface.addColumn("teachers", "phone", {
                type: Sequelize.STRING,
                allowNull: true,
            });
        }
        // Добавляем временный столбец для achievements
        yield queryInterface.addColumn("teachers", "achievements_temp", {
            type: Sequelize.ARRAY(Sequelize.STRING),
            allowNull: true,
        });
        // Преобразуем данные из старого столбца в новый
        yield queryInterface.sequelize.query(`
      UPDATE teachers
      SET achievements_temp = string_to_array(achievements, ', ')
      WHERE achievements IS NOT NULL;
    `);
        // Удаляем старый столбец achievements
        yield queryInterface.removeColumn("teachers", "achievements");
        // Переименовываем временный столбец
        yield queryInterface.renameColumn("teachers", "achievements_temp", "achievements");
    }),
    down: (queryInterface, Sequelize) => __awaiter(void 0, void 0, void 0, function* () {
        // Удаляем поле phone, если оно существует
        const tableDefinition = yield queryInterface.describeTable("teachers");
        if (tableDefinition.phone) {
            yield queryInterface.removeColumn("teachers", "phone");
        }
        // Возвращаем старый столбец achievements
        yield queryInterface.addColumn("teachers", "achievements", {
            type: Sequelize.TEXT,
            allowNull: true,
        });
        // Преобразуем данные обратно в строку
        yield queryInterface.sequelize.query(`
      UPDATE teachers
      SET achievements = array_to_string(achievements_temp, ', ')
      WHERE achievements_temp IS NOT NULL;
    `);
        // Удаляем временный столбец
        yield queryInterface.removeColumn("teachers", "achievements_temp");
    }),
};
