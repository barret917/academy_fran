'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.renameColumn('disciplines', 'title', 'name');
    await queryInterface.renameColumn('disciplines', 'image', 'main_image');
    await queryInterface.changeColumn('disciplines', 'duration', {
      type: Sequelize.STRING,
      allowNull: false,
    });
    await queryInterface.addColumn('disciplines', 'benefits', {
      type: Sequelize.JSON,
      allowNull: false,
      defaultValue: [],
    });
    await queryInterface.addColumn('disciplines', 'images', {
      type: Sequelize.JSON,
      allowNull: false,
      defaultValue: [],
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.renameColumn('disciplines', 'name', 'title');
    await queryInterface.renameColumn('disciplines', 'main_image', 'image');
    await queryInterface.changeColumn('disciplines', 'duration', {
      type: Sequelize.INTEGER,
      allowNull: false,
    });
    await queryInterface.removeColumn('disciplines', 'benefits');
    await queryInterface.removeColumn('disciplines', 'images');
  },
};
