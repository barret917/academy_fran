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
module.exports = {
    up(queryInterface, Sequelize) {
        return __awaiter(this, void 0, void 0, function* () {
            // 1. Сначала удаляем дефолтное значение
            yield queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role DROP DEFAULT;
    `);
            // 2. Затем изменяем тип колонки на TEXT временно
            yield queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role TYPE TEXT;
    `);
            // 3. Удаляем старый ENUM тип
            yield queryInterface.sequelize.query(`
      DROP TYPE IF EXISTS enum_users_role;
    `);
            // 4. Создаем новый ENUM тип с дополнительной ролью teacher
            yield queryInterface.sequelize.query(`
      CREATE TYPE enum_users_role AS ENUM ('user', 'admin', 'teacher');
    `);
            // 5. Меняем тип колонки обратно на ENUM
            yield queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role TYPE enum_users_role USING (role::enum_users_role);
    `);
            // 6. Восстанавливаем дефолтное значение
            yield queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role SET DEFAULT 'user';
    `);
        });
    },
    down(queryInterface, Sequelize) {
        return __awaiter(this, void 0, void 0, function* () {
            // Аналогичные шаги для отката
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
        });
    },
};
