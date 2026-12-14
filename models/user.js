'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      User.hasMany(models.Booking , {
        foreignKey: 'UserId'
      })

      User.hasOne(models.UserProfile , {
        foreignKey: ' UserId'
      })
    }
  }
  User.init({
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: `Fill this Column`
        },
        notNull: {
          msg: `Fill this Column`
        }
      }

    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: `Fill this Column`
        },
        notNull: {
          msg: `Fill this Column`
        }
      }

    },
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};