"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = exports.initializeUserModel = void 0;
const sequelize_1 = require("sequelize");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
class User extends sequelize_1.Model {
    comparePassword(password) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!password || !this.password) {
                console.log('No password provided or user password is empty');
                return false;
            }
            console.log(`Comparing: input='${password}', stored='${this.password}'`);
            try {
                const result = yield bcryptjs_1.default.compare(password, this.password);
                console.log('Comparison result:', result);
                return result;
            }
            catch (error) {
                console.error('Password comparison error:', error);
                return false;
            }
        });
    }
    static hashPassword(user) {
        return __awaiter(this, void 0, void 0, function* () {
            // Проверяем, что пароль был изменен и это не уже хешированное значение
            if (user.changed('password')) {
                // Если пароль уже хеширован (начинается с $2a$), не хешируем повторно
                if (user.password.startsWith('$2a$')) {
                    return;
                }
                try {
                    const salt = yield bcryptjs_1.default.genSalt(10);
                    user.password = yield bcryptjs_1.default.hash(user.password, salt);
                }
                catch (error) {
                    console.error('Password hashing error:', error);
                    throw error;
                }
            }
        });
    }
    static associate(models) {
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
exports.User = User;
const initializeUserModel = (sequelize) => {
    User.init({
        id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        firstName: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: true,
            },
        },
        lastName: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: true,
            },
        },
        birthDate: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: true,
        },
        phone: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                notEmpty: true,
            },
        },
        password: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            validate: {
                len: [6, 100],
            },
        },
        email: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true,
            },
        },
        enrolledDisciplineIds: {
            type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
            allowNull: false,
            defaultValue: [],
        },
        role: {
            type: sequelize_1.DataTypes.ENUM('user', 'admin', 'teacher'),
            allowNull: false,
            defaultValue: 'user',
        },
        confirmationCode: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: true,
        },
        isConfirmed: {
            type: sequelize_1.DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
        },
        teachers: {
            type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.INTEGER),
            allowNull: true,
        },
    }, {
        sequelize,
        modelName: 'User',
        tableName: 'users',
        timestamps: true,
        hooks: {
            beforeCreate: (user) => __awaiter(void 0, void 0, void 0, function* () {
                yield User.hashPassword(user);
                if (!user.role)
                    user.role = 'user';
                user.isConfirmed = user.isConfirmed || false;
            }),
            beforeUpdate: (user) => __awaiter(void 0, void 0, void 0, function* () {
                yield User.hashPassword(user);
            }),
        },
    });
    return User;
};
exports.initializeUserModel = initializeUserModel;
