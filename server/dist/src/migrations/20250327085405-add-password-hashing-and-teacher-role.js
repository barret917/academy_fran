// Файл: migrations/YYYYMMDDHHMMSS-add-password-hashing-and-teacher-role.js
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
const bcrypt = require("bcryptjs");
module.exports = {
    up(queryInterface, Sequelize) {
        return __awaiter(this, void 0, void 0, function* () {
            // 1. Добавляем роль 'teacher' в ENUM (если еще не добавлено)
            yield queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role DROP DEFAULT;
    `);
            yield queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role TYPE TEXT;
    `);
            yield queryInterface.sequelize.query(`
      DROP TYPE IF EXISTS enum_users_role;
    `);
            yield queryInterface.sequelize.query(`
      CREATE TYPE enum_users_role AS ENUM ('user', 'admin', 'teacher');
    `);
            yield queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role TYPE enum_users_role USING (role::enum_users_role);
    `);
            yield queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role SET DEFAULT 'user';
    `);
            // 2. Хешируем существующие пароли
            const users = yield queryInterface.sequelize.query("SELECT id, password FROM users;", { type: Sequelize.QueryTypes.SELECT });
            for (const user of users) {
                if (!user.password.startsWith("$2b$")) {
                    // Проверяем, не хеширован ли уже пароль
                    const hashedPassword = yield bcrypt.hash(user.password, 10);
                    yield queryInterface.sequelize.query(`UPDATE users SET password = :hashedPassword WHERE id = :userId`, {
                        replacements: {
                            hashedPassword,
                            userId: user.id,
                        },
                    });
                }
            }
        });
    },
    down(queryInterface, Sequelize) {
        return __awaiter(this, void 0, void 0, function* () {
            // Откат изменений ENUM (удаляем 'teacher')
            yield queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role DROP DEFAULT;
    `);
            yield queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role TYPE TEXT;
    `);
            yield queryInterface.sequelize.query(`
      DROP TYPE IF EXISTS enum_users_role;
    `);
            yield queryInterface.sequelize.query(`
      CREATE TYPE enum_users_role AS ENUM ('user', 'admin');
    `);
            yield queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role TYPE enum_users_role USING (
        CASE 
          WHEN role = 'teacher' THEN 'user'::enum_users_role
          ELSE role::enum_users_role
        END
      );
    `);
            yield queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role SET DEFAULT 'user';
    `);
            // Откат хеширования паролей невозможен, так как процесс необратим
            console.warn("Внимание: Хешированные пароли не могут быть восстановлены в исходное состояние");
        });
    },
};
