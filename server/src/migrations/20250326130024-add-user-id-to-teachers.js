module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn("teachers", "user_id", {
      type: Sequelize.INTEGER,
      allowNull: true,
    });

    const [users] = await queryInterface.sequelize.query(
      "SELECT id FROM users LIMIT 1"
    );

    const defaultUserId = users[0]?.id || 1;

    await queryInterface.sequelize.query(
      `UPDATE teachers SET user_id = ${defaultUserId} WHERE user_id IS NULL`
    );

    await queryInterface.changeColumn("teachers", "user_id", {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    });
  },

  down: async (queryInterface) => {
    await queryInterface.removeColumn("teachers", "user_id");
  },
};
