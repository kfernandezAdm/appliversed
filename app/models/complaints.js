'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Complaints extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Complaints.init({
    owner: DataTypes.STRING,
    email: DataTypes.STRING,
    productid: DataTypes.STRING,
    projectid: DataTypes.STRING,
    complaint: DataTypes.STRING,
    status: DataTypes.STRING,
    daterecieve: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Complaints',
  });
  return Complaints;
};