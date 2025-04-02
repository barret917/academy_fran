import { Model, DataTypes, Optional, Sequelize } from "sequelize";

interface OrderAttributes {
  id: number;
  disciplineTitle: string;
  totalPrice: number;
  userId: number;
}

interface OrderCreationAttributes extends Optional<OrderAttributes, "id"> {}

class Order
  extends Model<OrderAttributes, OrderCreationAttributes>
  implements OrderAttributes
{
  public id!: number;
  public disciplineTitle!: string;
  public totalPrice!: number;
  public userId!: number;

  static associate(models: any) {
    Order.belongsTo(models.User, { foreignKey: "user_id" });
  }
}

const initializeOrderModel = (sequelize: Sequelize) => {
  Order.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      disciplineTitle: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      totalPrice: {
        type: DataTypes.FLOAT,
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
      modelName: "Order",
      tableName: "orders",
      underscored: true,
      timestamps: true,
    }
  );

  return Order;
};

export { initializeOrderModel, Order };
