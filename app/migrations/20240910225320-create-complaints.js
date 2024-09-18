'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Complaints', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      owner: {
        type: Sequelize.STRING
      },
      email: {
        type: Sequelize.STRING
      },
      productid: {
        type: Sequelize.STRING
      },
      projectid: {
        type: Sequelize.STRING
      },
      complaint: {
        type: Sequelize.STRING
      },
      status: {
        type: Sequelize.STRING
      },
      daterecieve: {
        type: Sequelize.STRING
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Complaints');
  }
};