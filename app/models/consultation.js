'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Consultation extends Model {
    static associate(models) {
      // optional: Consultation.belongsTo(models.Service, { foreignKey: 'services', targetKey: 'key' });
    }
  }
  Consultation.init({
    contactName: DataTypes.STRING,
    businessName: DataTypes.STRING,
    website: DataTypes.STRING,
    phone: DataTypes.STRING,
    email: DataTypes.STRING,
    service: DataTypes.STRING,
    details: DataTypes.TEXT,
    preferred_date: DataTypes.STRING,
    status: DataTypes.STRING,
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  }, {
    sequelize,
    modelName: 'Consultation',
  });
  return Consultation;
};

