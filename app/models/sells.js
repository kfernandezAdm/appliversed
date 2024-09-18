'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Sells extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Sells.init({
    contractid: DataTypes.STRING,
    valuepropose: DataTypes.STRING,
    buyername: DataTypes.STRING,
    buyeremail: DataTypes.STRING,
    buyerphone: DataTypes.STRING,
    product: DataTypes.STRING,
    projectid: DataTypes.STRING,
    valueprovided: DataTypes.STRING,
    sellprice: DataTypes.STRING,
    description: DataTypes.STRING,
    projectImportances: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Sells',
  });
  return Sells;
};