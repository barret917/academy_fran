"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("enrollments", {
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
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("enrollments");
  },
};
