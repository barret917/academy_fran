import { Model, DataTypes, Optional, Sequelize } from "sequelize";

interface QuestionAttributes {
  id: number;
  name: string;
  phone: string;
}

interface QuestionCreationAttributes
  extends Optional<QuestionAttributes, "id"> {}

class Question
  extends Model<QuestionAttributes, QuestionCreationAttributes>
  implements QuestionAttributes
{
  public id!: number;
  public name!: string;
  public phone!: string;
}

const initializeQuestionModel = (sequelize: Sequelize) => {
  Question.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Question",
      tableName: "questions",
      underscored: true,
      timestamps: true,
    }
  );

  return Question;
};

export { initializeQuestionModel, Question };
