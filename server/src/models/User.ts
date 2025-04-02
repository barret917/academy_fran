import { Model, DataTypes, Optional, Sequelize } from 'sequelize';
import bcrypt from 'bcryptjs';

interface UserAttributes {
  id: number;
  firstName: string;
  lastName: string;
  birthDate: Date | null;
  phone: string;
  password: string;
  email: string;
  enrolledDisciplineIds: number[];
  role: 'user' | 'admin' | 'teacher';
  confirmationCode: string | null;
  isConfirmed: boolean;
  teachers: number[];
}

interface UserCreationAttributes
  extends Optional<
    UserAttributes,
    | 'id'
    | 'role'
    | 'confirmationCode'
    | 'isConfirmed'
    | 'birthDate'
    | 'enrolledDisciplineIds'
    | 'teachers'
  > {}

class User
  extends Model<UserAttributes, UserCreationAttributes>
  implements UserAttributes
{
  public courses!: string[];
  public teachers!: number[];
  public id!: number;
  public firstName!: string;
  public lastName!: string;
  public birthDate!: Date | null;
  public phone!: string;
  public password!: string;
  public email!: string;
  public enrolledDisciplineIds!: number[];
  public role!: 'user' | 'admin' | 'teacher';
  public confirmationCode!: string | null;
  public isConfirmed!: boolean;

  public async comparePassword(password: string): Promise<boolean> {
    if (!password || !this.password) {
      console.log('No password provided or user password is empty');
      return false;
    }
    console.log(`Comparing: input='${password}', stored='${this.password}'`);
    try {
      const result = await bcrypt.compare(password, this.password);
      console.log('Comparison result:', result);
      return result;
    } catch (error) {
      console.error('Password comparison error:', error);
      return false;
    }
  }

  static async hashPassword(user: User) {
    // Проверяем, что пароль был изменен и это не уже хешированное значение
    if (user.changed('password')) {
      // Если пароль уже хеширован (начинается с $2a$), не хешируем повторно
      if (user.password.startsWith('$2a$')) {
        return;
      }

      try {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      } catch (error) {
        console.error('Password hashing error:', error);
        throw error;
      }
    }
  }

  static associate(models: any) {
    User.hasMany(models.Enrollment, {
      foreignKey: 'user_id',
      as: 'enrollments',
    });
    User.hasMany(models.Certificate, {
      foreignKey: 'user_id',
      as: 'certificates',
    });
    User.hasMany(models.Order, {
      foreignKey: 'user_id',
      as: 'orders',
    });
  }
}

const initializeUserModel = (sequelize: Sequelize) => {
  User.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      firstName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },
      birthDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          notEmpty: true,
        },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          len: [6, 100],
        },
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      enrolledDisciplineIds: {
        type: DataTypes.ARRAY(DataTypes.INTEGER),
        allowNull: false,
        defaultValue: [],
      },
      role: {
        type: DataTypes.ENUM('user', 'admin', 'teacher'),
        allowNull: false,
        defaultValue: 'user',
      },
      confirmationCode: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      isConfirmed: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },

      teachers: {
        type: DataTypes.ARRAY(DataTypes.INTEGER),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'User',
      tableName: 'users',
      timestamps: true,
      hooks: {
        beforeCreate: async (user) => {
          await User.hashPassword(user);
          if (!user.role) user.role = 'user';
          user.isConfirmed = user.isConfirmed || false;
        },
        beforeUpdate: async (user) => {
          await User.hashPassword(user);
        },
      },
    },
  );

  return User;
};

export { initializeUserModel, User };
