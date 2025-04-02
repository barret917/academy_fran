// models/Discipline.ts
import { Model, DataTypes, Optional, Sequelize } from 'sequelize';

interface DisciplineAttributes {
  id: number;
  name: string;
  mainImage: string;
  duration: string;
  description: string;
  benefits: string[];
  images: string[];
  priceGroup: number;
  priceIndividual: number;
  priceCourse: number;
}

interface DisciplineCreationAttributes
  extends Optional<DisciplineAttributes, 'id'> {}

class Discipline
  extends Model<DisciplineAttributes, DisciplineCreationAttributes>
  implements DisciplineAttributes
{
  public id!: number;
  public name!: string;
  public mainImage!: string;
  public duration!: string;
  public description!: string;
  public benefits!: string[];
  public images!: string[];
  public priceGroup!: number;
  public priceIndividual!: number;
  public priceCourse!: number;
}

const initializeDisciplineModel = (sequelize: Sequelize) => {
  Discipline.init(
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
      mainImage: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      duration: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      benefits: {
        type: DataTypes.JSON,
        allowNull: false,
      },
      images: {
        type: DataTypes.JSON,
        allowNull: false,
      },
      priceGroup: {
        type: DataTypes.FLOAT,
        allowNull: false,
      },
      priceIndividual: {
        type: DataTypes.FLOAT,
        allowNull: false,
      },
      priceCourse: {
        type: DataTypes.FLOAT,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Discipline',
      tableName: 'disciplines',
      underscored: true,
      timestamps: true,
    },
  );

  return Discipline;
};

export { initializeDisciplineModel, Discipline };
