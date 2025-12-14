'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Employee extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Employee.belongsTo(models.Employer)
      Employee.belongsTo(models.Job)
    }
  }
  Employee.init({
    name: {
      type: DataTypes.STRING,
      validate: {
        notEmpty: {
          message: "Name can't be empty",
        },
      },
    },
    age: DataTypes.INTEGER,
    city: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    EmployerId: DataTypes.INTEGER,
    JobId: DataTypes.INTEGER,
  }, {
    sequelize,
    modelName: 'Employee',
  });
  return Employee;
};