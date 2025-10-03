'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class questionnaire extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  questionnaire.init({
    title: DataTypes.STRING,
    pages: DataTypes.JSON,
    description: DataTypes.TEXT,
    isSubmitted: DataTypes.BOOLEAN,
    submitterName: DataTypes.STRING,
    submitterEmail: DataTypes.STRING,
    submitterPhone: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'questionnaire',
  });
  return questionnaire;
};