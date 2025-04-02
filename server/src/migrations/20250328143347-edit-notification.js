// Файл: migrations/XXXXXX-update-notifications-table.ts

import { QueryInterface, DataTypes } from "sequelize";

module.exports = {
  async up(queryInterface, Sequelize) {
    // Добавляем новые столбцы
    await queryInterface.addColumn("notifications", "user_id", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "users",
        key: "id",
      },
    });

    await queryInterface.addColumn("notifications", "type", {
      type: Sequelize.ENUM(
        "enrollment_created",
        "enrollment_accepted",
        "enrollment_rejected",
        "system"
      ),
      allowNull: false,
      defaultValue: "enrollment_created",
    });

    await queryInterface.addColumn("notifications", "message", {
      type: Sequelize.STRING(500),
      allowNull: false,
      defaultValue: "",
    });

    // Делаем teacher_id nullable
    await queryInterface.changeColumn("notifications", "teacher_id", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "teachers",
        key: "id",
      },
    });

    // Добавляем проверочное ограничение
    await queryInterface.sequelize.query(`
      ALTER TABLE notifications
      ADD CONSTRAINT check_notification_recipient
      CHECK (
        (teacher_id IS NOT NULL AND user_id IS NULL) OR
        (teacher_id IS NULL AND user_id IS NOT NULL)
      )
    `);
  },

  async down(queryInterface, Sequelize) {
    // Удаляем ограничение
    await queryInterface.sequelize.query(`
      ALTER TABLE notifications
      DROP CONSTRAINT check_notification_recipient
    `);

    // Удаляем добавленные столбцы
    await queryInterface.removeColumn("notifications", "user_id");
    await queryInterface.removeColumn("notifications", "type");
    await queryInterface.removeColumn("notifications", "message");

    // Возвращаем teacher_id обратно к not null
    await queryInterface.changeColumn("notifications", "teacher_id", {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "teachers",
        key: "id",
      },
    });
  },
};
