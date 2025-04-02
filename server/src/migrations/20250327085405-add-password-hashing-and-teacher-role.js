// Файл: migrations/YYYYMMDDHHMMSS-add-password-hashing-and-teacher-role.js

"use strict";

const bcrypt = require("bcryptjs");

module.exports = {
  async up(queryInterface, Sequelize) {
    // 1. Добавляем роль 'teacher' в ENUM (если еще не добавлено)
    await queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role DROP DEFAULT;
    `);

    await queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role TYPE TEXT;
    `);

    await queryInterface.sequelize.query(`
      DROP TYPE IF EXISTS enum_users_role;
    `);

    await queryInterface.sequelize.query(`
      CREATE TYPE enum_users_role AS ENUM ('user', 'admin', 'teacher');
    `);

    await queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role TYPE enum_users_role USING (role::enum_users_role);
    `);

    await queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role SET DEFAULT 'user';
    `);

    // 2. Хешируем существующие пароли
    const users = await queryInterface.sequelize.query(
      "SELECT id, password FROM users;",
      { type: Sequelize.QueryTypes.SELECT }
    );

    for (const user of users) {
      if (!user.password.startsWith("$2b$")) {
        // Проверяем, не хеширован ли уже пароль
        const hashedPassword = await bcrypt.hash(user.password, 10);
        await queryInterface.sequelize.query(
          `UPDATE users SET password = :hashedPassword WHERE id = :userId`,
          {
            replacements: {
              hashedPassword,
              userId: user.id,
            },
          }
        );
      }
    }
  },

  async down(queryInterface, Sequelize) {
    // Откат изменений ENUM (удаляем 'teacher')
    await queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role DROP DEFAULT;
    `);

    await queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role TYPE TEXT;
    `);

    await queryInterface.sequelize.query(`
      DROP TYPE IF EXISTS enum_users_role;
    `);

    await queryInterface.sequelize.query(`
      CREATE TYPE enum_users_role AS ENUM ('user', 'admin');
    `);

    await queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role TYPE enum_users_role USING (
        CASE 
          WHEN role = 'teacher' THEN 'user'::enum_users_role
          ELSE role::enum_users_role
        END
      );
    `);

    await queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role SET DEFAULT 'user';
    `);

    // Откат хеширования паролей невозможен, так как процесс необратим
    console.warn(
      "Внимание: Хешированные пароли не могут быть восстановлены в исходное состояние"
    );
  },
};
