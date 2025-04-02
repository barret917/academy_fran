import { Model, DataTypes, Optional, Sequelize } from "sequelize";

interface TeacherAttributes {
  id: number;
  userId: number;
  disciplineId: number;
  name: string;
  achievements: string[];
  description: string;
  phone: string;
  email: string;
  students: number[];
  photo: string;
}

interface TeacherCreationAttributes extends Optional<TeacherAttributes, "id"> {}

class Teacher
  extends Model<TeacherAttributes, TeacherCreationAttributes>
  implements TeacherAttributes
{
  public id!: number;
  public userId!: number;
  public disciplineId!: number;
  public name!: string;
  public achievements!: string[];
  public description!: string;
  public phone!: string;
  public email!: string;
  public students!: number[];
  public photo!: string;

  static associate(models: any) {
    Teacher.belongsTo(models.Discipline, {
      foreignKey: "discipline_id",
      as: "discipline",
    });

    Teacher.belongsTo(models.User, {
      foreignKey: "user_id",
      as: "user",
    });

    Teacher.hasMany(models.Enrollment, {
      foreignKey: "teacher_id",
      as: "enrollments",
    });

    Teacher.hasMany(models.Notification, {
      foreignKey: "teacher_id",
      as: "notifications",
    });
  }
}

const initializeTeacherModel = (sequelize: Sequelize) => {
  Teacher.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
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
      disciplineId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "disciplines",
          key: "id",
        },
        field: "discipline_id",
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      achievements: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: true,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      students: {
        type: DataTypes.ARRAY(DataTypes.INTEGER),
        allowNull: true,
      },
      photo: {
        type: DataTypes.STRING(2048),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "Teacher",
      tableName: "teachers",
      underscored: true,
      timestamps: true,
    }
  );

  return Teacher;
};

export { initializeTeacherModel, Teacher };
