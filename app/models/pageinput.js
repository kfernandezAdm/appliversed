'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class pageInput extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  pageInput.init({
    pageid: DataTypes.STRING,
    type: DataTypes.STRING,
    class: DataTypes.STRING,
    value: DataTypes.STRING,
    placeholder: DataTypes.STRING,
    style: DataTypes.STRING,
    event: DataTypes.STRING,
    name: DataTypes.STRING,
    disable: DataTypes.BOOLEAN,
    label: DataTypes.STRING,
    placement: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'pageInput',
  });
  return pageInput;
};