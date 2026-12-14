'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('users', 'password_hash', { type: Sequelize.STRING(255), allowNull: true });
    await queryInterface.changeColumn('users', 'first_name', { type: Sequelize.STRING(100), allowNull: true });
    await queryInterface.changeColumn('users', 'last_name', { type: Sequelize.STRING(100), allowNull: true });
    await queryInterface.changeColumn('users', 'is_active', { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('users', 'password_hash', { type: Sequelize.STRING(255), allowNull: false });
    await queryInterface.changeColumn('users', 'first_name', { type: Sequelize.STRING(100), allowNull: false });
    await queryInterface.changeColumn('users', 'last_name', { type: Sequelize.STRING(100), allowNull: false });
    await queryInterface.changeColumn('users', 'is_active', { type: Sequelize.BOOLEAN, allowNull: true, defaultValue: true });
  }
};
