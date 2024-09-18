'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Product extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Product.init({
    product: DataTypes.STRING,
    description: DataTypes.STRING,
    maxprices: DataTypes.STRING,
    minprice: DataTypes.STRING,
    perks: DataTypes.ARRAY(DataTypes.STRING),
    includes: DataTypes.ARRAY(DataTypes.STRING),
    liked: DataTypes.INTEGER,
    bought: DataTypes.INTEGER,
    createdAt: DataTypes.DATE,
  }, {
    sequelize,
    modelName: 'Product',
  });
  return Product;
};