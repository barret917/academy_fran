import { Model, DataTypes, Optional, Sequelize, Op } from "sequelize";

enum EnrollmentStatus {
  PENDING = "pending",
  ACCEPTED = "accepted",
  REJECTED = "rejected",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
}

interface EnrollmentAttributes {
  id: number;
  disciplineId: number;
  disciplineTitle: string;
  classType: string;
  lessonsCount: number;
  peopleCount: number[];
  enrollmentDate: Date;
  startTime: string;
  startDate: Date;
  userId: number;
  status: EnrollmentStatus;
  teacherId?: number | null;
}

interface EnrollmentCreationAttributes
  extends Optional<EnrollmentAttributes, "id"> {}

class Enrollment
  extends Model<EnrollmentAttributes, EnrollmentCreationAttributes>
  implements EnrollmentAttributes
{
  public id!: number;
  public disciplineId!: number;
  public disciplineTitle!: string;
  public classType!: string;
  public lessonsCount!: number;
  public peopleCount!: number[];
  public enrollmentDate!: Date;
  public startTime!: string;
  public startDate!: Date;
  public userId!: number;
  public status!: EnrollmentStatus;
  public teacherId!: number | null;

  static associate(models: any) {
    Enrollment.belongsTo(models.User, {
      foreignKey: "user_id",
      as: "student",
    });

    Enrollment.belongsTo(models.Teacher, {
      foreignKey: "teacher_id",
      as: "teacher",
    });

    Enrollment.belongsTo(models.Discipline, {
      foreignKey: "discipline_id",
      as: "discipline",
    });

    Enrollment.hasMany(models.Notification, {
      foreignKey: "enrollment_id",
      as: "notifications",
    });
  }

  static async createEnrollment(
    data: EnrollmentCreationAttributes,
    sequelize: Sequelize
  ) {
    const transaction = await sequelize.transaction();

    try {
      const enrollment = await Enrollment.create(data, { transaction });

      const teachers = await sequelize.models.Teacher.findAll({
        where: { disciplineId: data.disciplineId },
        transaction,
      });

      if (teachers?.length > 0) {
        await sequelize.models.Notification.bulkCreate(
          teachers.map((teacher: any) => ({
            teacherId: teacher.id,
            enrollmentId: enrollment.id,
            isRead: false,
          })),
          { transaction }
        );
      }

      await transaction.commit();
      return enrollment;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  static async acceptEnrollment(
    id: number,
    teacherId: number,
    sequelize: Sequelize
  ) {
    const transaction = await sequelize.transaction();

    try {
      const enrollment = await Enrollment.findByPk(id, { transaction });
      if (!enrollment) throw new Error("Enrollment not found");

      await enrollment.update(
        {
          status: EnrollmentStatus.ACCEPTED,
          teacherId,
        },
        { transaction }
      );

      await sequelize.models.Notification.destroy({
        where: {
          enrollmentId: id,
          teacherId: { [Op.not]: teacherId },
        },
        transaction,
      });

      await transaction.commit();
      return enrollment;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}

const initializeEnrollmentModel = (sequelize: Sequelize) => {
  Enrollment.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      disciplineId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "disciplines",
          key: "id",
        },
        field: "discipline_id",
      },
      disciplineTitle: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      classType: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      lessonsCount: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      peopleCount: {
        type: DataTypes.ARRAY(DataTypes.INTEGER),
        allowNull: false,
      },
      enrollmentDate: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      startTime: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      startDate: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        field: "user_id",
      },
      status: {
        type: DataTypes.ENUM(
          EnrollmentStatus.PENDING,
          EnrollmentStatus.ACCEPTED,
          EnrollmentStatus.REJECTED,
          EnrollmentStatus.COMPLETED,
          EnrollmentStatus.CANCELLED
        ),
        allowNull: false,
        defaultValue: EnrollmentStatus.PENDING,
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
    },
    {
      sequelize,
      modelName: "Enrollment",
      tableName: "enrollments",
      underscored: true,
      timestamps: true,
    }
  );

  return Enrollment;
};

// Экспортируем как единый объект
export default {
  initializeEnrollmentModel,
  Enrollment,
  EnrollmentStatus,
};
