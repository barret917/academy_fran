import { Model, DataTypes, Optional, Sequelize } from "sequelize";

interface NotificationAttributes {
  id: number;
  teacherId?: number | null;
  userId?: number | null;
  enrollmentId: number;
  isRead: boolean;
  type:
    | "enrollment_created"
    | "enrollment_accepted"
    | "enrollment_rejected"
    | "system";
  message: string;
}

interface NotificationCreationAttributes
  extends Optional<NotificationAttributes, "id" | "isRead"> {}

class Notification
  extends Model<NotificationAttributes, NotificationCreationAttributes>
  implements NotificationAttributes
{
  public id!: number;
  public teacherId!: number | null;
  public userId!: number | null;
  public enrollmentId!: number;
  public isRead!: boolean;
  public type!:
    | "enrollment_created"
    | "enrollment_accepted"
    | "enrollment_rejected"
    | "system";
  public message!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static associate(models: any) {
    Notification.belongsTo(models.Teacher, {
      foreignKey: "teacherId",
      as: "teacher",
    });

    Notification.belongsTo(models.User, {
      foreignKey: "userId",
      as: "user",
    });

    Notification.belongsTo(models.Enrollment, {
      foreignKey: "enrollmentId",
      as: "enrollment",
    });
  }
}

const initializeNotificationModel = (sequelize: Sequelize) => {
  Notification.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      teacherId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "teachers",
          key: "id",
        },
        field: "teacher_id",
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "users",
          key: "id",
        },
        field: "user_id",
      },
      enrollmentId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "enrollments",
          key: "id",
        },
        field: "enrollment_id",
      },
      isRead: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: "is_read",
      },
      type: {
        type: DataTypes.ENUM(
          "enrollment_created",
          "enrollment_accepted",
          "enrollment_rejected",
          "system"
        ),
        allowNull: false,
        defaultValue: "enrollment_created",
      },
      message: {
        type: DataTypes.STRING(500),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Notification",
      tableName: "notifications",
      underscored: true,
      timestamps: true,
      validate: {
        eitherTeacherOrUser() {
          if (!this.teacherId && !this.userId) {
            throw new Error(
              "Notification must have either teacherId or userId"
            );
          }
          if (this.teacherId && this.userId) {
            throw new Error(
              "Notification cannot have both teacherId and userId"
            );
          }
        },
      },
    }
  );

  return Notification;
};

export { initializeNotificationModel, Notification };
