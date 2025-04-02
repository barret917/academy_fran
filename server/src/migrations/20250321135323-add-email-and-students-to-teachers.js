"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn("teachers", "email", {
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.addColumn("teachers", "students", {
      type: Sequelize.ARRAY(Sequelize.INTEGER),
      allowNull: true,
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn("teachers", "email");
    await queryInterface.removeColumn("teachers", "students");
  },
};
