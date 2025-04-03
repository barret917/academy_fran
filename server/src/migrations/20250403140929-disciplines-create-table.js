"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("disciplines", {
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
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("disciplines");
  },
};
