import { Model, DataTypes, Optional, Sequelize } from "sequelize";

interface CertificateAttributes {
  id: number;
  title: string;
  downloadLink: string;
  userId: number;
}

interface CertificateCreationAttributes
  extends Optional<CertificateAttributes, "id"> {}

class Certificate
  extends Model<CertificateAttributes, CertificateCreationAttributes>
  implements CertificateAttributes
{
  public id!: number;
  public title!: string;
  public downloadLink!: string;
  public userId!: number;

  static associate(models: any) {
    Certificate.belongsTo(models.User, { foreignKey: "user_id" });
  }
}

const initializeCertificateModel = (sequelize: Sequelize) => {
  Certificate.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      downloadLink: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
      },
    },
    {
      sequelize,
      modelName: "Certificate",
      tableName: "certificates",
      underscored: true,
      timestamps: true,
    }
  );

  return Certificate;
};

export { initializeCertificateModel, Certificate };
