"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    // 1. Сначала удаляем дефолтное значение
    await queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role DROP DEFAULT;
    `);

    // 2. Затем изменяем тип колонки на TEXT временно
    await queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role TYPE TEXT;
    `);

    // 3. Удаляем старый ENUM тип
    await queryInterface.sequelize.query(`
      DROP TYPE IF EXISTS enum_users_role;
    `);

    // 4. Создаем новый ENUM тип с дополнительной ролью teacher
    await queryInterface.sequelize.query(`
      CREATE TYPE enum_users_role AS ENUM ('user', 'admin', 'teacher');
    `);

    // 5. Меняем тип колонки обратно на ENUM
    await queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role TYPE enum_users_role USING (role::enum_users_role);
    `);

    // 6. Восстанавливаем дефолтное значение
    await queryInterface.sequelize.query(`
      ALTER TABLE users 
      ALTER COLUMN role SET DEFAULT 'user';
    `);
  },

  async down(queryInterface, Sequelize) {
    // Аналогичные шаги для отката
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
  },
};
