'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Service extends Model {
    static associate(models) {
      // optional: Service.hasMany(models.Consultation, { foreignKey: 'services', sourceKey: 'key' });
    }
  }
  Service.init({
    key: DataTypes.STRING,
    title: DataTypes.STRING,
    description: DataTypes.TEXT,
    isActive: DataTypes.BOOLEAN,
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  }, {
    sequelize,
    modelName: 'Service',
  });
  return Service;
};

