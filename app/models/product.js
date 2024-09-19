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
    perks: {
      type: DataTypes.TEXT,
      get() {
        const value = this.getDataValue('perks');
        return value ? JSON.parse(value) : [];
      },
      set(value) {
        this.setDataValue('perks', JSON.stringify(value));
      }
    },
    includes: {
      type: DataTypes.TEXT,
      get() {
        const value = this.getDataValue('includes');
        return value ? JSON.parse(value) : [];
      },
      set(value) {
        this.setDataValue('includes', JSON.stringify(value));
      }
    },
    liked: DataTypes.INTEGER,
    bought: DataTypes.INTEGER,
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'Product',
  });
  return Product;
};
