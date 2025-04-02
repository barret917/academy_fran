import { QueryInterface, DataTypes } from "sequelize";

module.exports = {
  up: async (queryInterface) => {
    // Проверяем существование типа enum перед созданием
    const enumExists = await queryInterface.sequelize.query(
      `SELECT 1 FROM pg_type WHERE typname = 'enum_enrollments_status'`,
      { type: queryInterface.sequelize.QueryTypes.SELECT }
    );

    if (enumExists.length === 0) {
      await queryInterface.sequelize.query(
        "CREATE TYPE \"enum_enrollments_status\" AS ENUM('pending', 'accepted', 'rejected', 'completed', 'cancelled')"
      );
    }

    // Добавляем статус в enrollments (если столбец еще не существует)
    const tableDescription = await queryInterface.describeTable("enrollments");
    if (!tableDescription.status) {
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
    }

    // Меняем teacher_id на ссылку на таблицу teachers (если внешний ключ еще не изменен)
    try {
      await queryInterface.removeConstraint(
        "enrollments",
        "enrollments_teacher_id_fkey"
      );
    } catch (e) {
      // Ошибка означает что ограничение уже удалено или не существует
    }

    await queryInterface.changeColumn("enrollments", "teacher_id", {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "teachers",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    });

    // Добавляем discipline_id в enrollments (если столбец еще не существует)
    if (!tableDescription.discipline_id) {
      await queryInterface.addColumn("enrollments", "discipline_id", {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "disciplines",
          key: "id",
        },
      });
    }

    // Создаем таблицу notifications (если она еще не существует)
    const tables = await queryInterface.showAllTables();
    if (!tables.includes("notifications")) {
      await queryInterface.createTable("notifications", {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        teacher_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "teachers",
            key: "id",
          },
        },
        enrollment_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "enrollments",
            key: "id",
          },
        },
        is_read: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        },
        created_at: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: DataTypes.NOW,
        },
        updated_at: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: DataTypes.NOW,
        },
      });

      await queryInterface.addIndex("notifications", ["teacher_id", "is_read"]);
    }
  },

  down: async (queryInterface) => {
    // Удаляем таблицу notifications если она существует
    const tables = await queryInterface.showAllTables();
    if (tables.includes("notifications")) {
      await queryInterface.dropTable("notifications");
    }

    // Удаляем столбцы если они существуют
    const tableDescription = await queryInterface.describeTable("enrollments");
    if (tableDescription.status) {
      await queryInterface.removeColumn("enrollments", "status");
    }
    if (tableDescription.discipline_id) {
      await queryInterface.removeColumn("enrollments", "discipline_id");
    }

    // Возвращаем teacher_id как ссылку на users если ограничение было изменено
    try {
      await queryInterface.removeConstraint(
        "enrollments",
        "enrollments_teacher_id_fkey"
      );
      await queryInterface.changeColumn("enrollments", "teacher_id", {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "users",
          key: "id",
        },
      });
    } catch (e) {
      console.error("Error reverting teacher_id reference:", e);
    }

    // Удаляем тип enum если он существует
    const enumExists = await queryInterface.sequelize.query(
      `SELECT 1 FROM pg_type WHERE typname = 'enum_enrollments_status'`,
      { type: queryInterface.sequelize.QueryTypes.SELECT }
    );
    if (enumExists.length > 0) {
      await queryInterface.sequelize.query(
        'DROP TYPE IF EXISTS "enum_enrollments_status";'
      );
    }
  },
};
