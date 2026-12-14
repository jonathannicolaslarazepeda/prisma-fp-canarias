'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    await queryInterface.bulkInsert('role_users', [
      {
        id: 1,
        user_id: 1,
        role_id: 2
      },
      {
        id: 2,
        user_id: 2,
        role_id: 1
      },
      {
        id: 3,
        user_id: 3,
        role_id: 3
      },
      {
        id: 4,
        user_id: 4,
        role_id: 4
      }
    ], {});

    // Synchronize PostgreSQL autoincrement
    if (queryInterface.sequelize.getDialect() === 'postgres') {
      await queryInterface.sequelize.query(`
        SELECT setval(
          pg_get_serial_sequence('public.role_users', 'id'),
          COALESCE((SELECT MAX(id) FROM public.role_users), 0) + 1,
          false
        );
      `);
    }
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('role_users', { id: [1, 2, 3, 4] });
  }
};