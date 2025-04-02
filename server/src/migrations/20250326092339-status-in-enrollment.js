import { QueryInterface, DataTypes } from "sequelize";

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.addColumn("enrollments", "status", {
      type: DataTypes.ENUM(
        "pending",
        "accepted",
        "rejected",
        "completed",
        "cancelled"
      ),
      allowNull: false,
      defaultValue: "pending",
    });

    // Если нужно добавить teacher_id как внешний ключ
    await queryInterface.addColumn("enrollments", "teacher_id", {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "users",
        key: "id",
      },
    });
  },

  down: async (queryInterface) => {
    await queryInterface.removeColumn("enrollments", "status");
    await queryInterface.removeColumn("enrollments", "teacher_id");

    // Удаляем ENUM тип
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_enrollments_status";'
    );
  },
};
