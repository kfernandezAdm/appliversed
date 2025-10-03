'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('pageInputs', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      pageid: {
        type: Sequelize.STRING
      },
      type: {
        type: Sequelize.STRING
      },
      id: {
        type: Sequelize.STRING
      },
      class: {
        type: Sequelize.STRING
      },
      value: {
        type: Sequelize.STRING
      },
      placeholder: {
        type: Sequelize.STRING
      },
      style: {
        type: Sequelize.STRING
      },
      event: {
        type: Sequelize.STRING
      },
      name: {
        type: Sequelize.STRING
      },
      disable: {
        type: Sequelize.BOOLEAN
      },
      label: {
        type: Sequelize.STRING
      },
      placement: {
        type: Sequelize.INTEGER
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
    await queryInterface.dropTable('pageInputs');
  }
};