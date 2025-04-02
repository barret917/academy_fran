"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Проверяем, существует ли столбец phone
    const tableDefinition = await queryInterface.describeTable("teachers");
    if (!tableDefinition.phone) {
      await queryInterface.addColumn("teachers", "phone", {
        type: Sequelize.STRING,
        allowNull: true,
      });
    }

    // Добавляем временный столбец для achievements
    await queryInterface.addColumn("teachers", "achievements_temp", {
      type: Sequelize.ARRAY(Sequelize.STRING),
      allowNull: true,
    });

    // Преобразуем данные из старого столбца в новый
    await queryInterface.sequelize.query(`
      UPDATE teachers
      SET achievements_temp = string_to_array(achievements, ', ')
      WHERE achievements IS NOT NULL;
    `);

    // Удаляем старый столбец achievements
    await queryInterface.removeColumn("teachers", "achievements");

    // Переименовываем временный столбец
    await queryInterface.renameColumn(
      "teachers",
      "achievements_temp",
      "achievements"
    );
  },

  down: async (queryInterface, Sequelize) => {
    // Удаляем поле phone, если оно существует
    const tableDefinition = await queryInterface.describeTable("teachers");
    if (tableDefinition.phone) {
      await queryInterface.removeColumn("teachers", "phone");
    }

    // Возвращаем старый столбец achievements
    await queryInterface.addColumn("teachers", "achievements", {
      type: Sequelize.TEXT,
      allowNull: true,
    });

    // Преобразуем данные обратно в строку
    await queryInterface.sequelize.query(`
      UPDATE teachers
      SET achievements = array_to_string(achievements_temp, ', ')
      WHERE achievements_temp IS NOT NULL;
    `);

    // Удаляем временный столбец
    await queryInterface.removeColumn("teachers", "achievements_temp");
  },
};
