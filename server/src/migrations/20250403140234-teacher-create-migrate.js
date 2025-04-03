"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("teachers", {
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
    await queryInterface.addIndex("teachers", ["user_id"], {
      unique: true,
      name: "teachers_user_id_unique",
    });

    await queryInterface.addIndex("teachers", ["email"], {
      unique: true,
      where: { email: { [Sequelize.Op.ne]: null } },
      name: "teachers_email_unique",
    });

    // Добавляем триггер для автоматического обновления updated_at
    await queryInterface.sequelize.query(`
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
  },

  async down(queryInterface, Sequelize) {
    // Удаляем триггер сначала
    await queryInterface.sequelize.query(`
      DROP TRIGGER IF EXISTS trigger_update_teachers_updated_at ON teachers;
      DROP FUNCTION IF EXISTS update_teachers_updated_at();
    `);

    // Удаляем таблицу
    await queryInterface.dropTable("teachers");
  },
};
