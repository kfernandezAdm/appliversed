'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Sells', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      contractid: {
        type: Sequelize.STRING
      },
      valuepropose: {
        type: Sequelize.STRING
      },
      buyername: {
        type: Sequelize.STRING
      },
      buyeremail: {
        type: Sequelize.STRING
      },
      buyerphone: {
        type: Sequelize.STRING
      },
      product: {
        type: Sequelize.STRING
      },
      projectid: {
        type: Sequelize.STRING
      },
      valueprovided: {
        type: Sequelize.STRING
      },
      sellprice: {
        type: Sequelize.STRING
      },
      description: {
        type: Sequelize.STRING
      },
      projectImportances: {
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
    await queryInterface.dropTable('Sells');
  }
};