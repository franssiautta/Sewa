'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Stuff extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Stuff.hasMany(models.Cart , {
        foreignKey: 'StuffId'
      })

      Stuff.belongsTo(models.Category , {
        foreignKey: 'CategoryId'
      })
    }
  }
  Stuff.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull:{
          msg: `Fill this Column`
        },
        notEmpty: {
          msg: `Fill this Column`  
        }
      }
    },
    price: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull:{
          msg: `Fill this Column`
        },
        notEmpty: {
          msg: `Fill this Column`  
        }
      }
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull:{
          msg: `Fill this Column`
        },
        notEmpty: {
          msg: `Fill this Column`  
        }
      }
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull:{
          msg: `Fill this Column`
        },
        notEmpty: {
          msg: `Fill this Column`  
        }
      }
    },
    CategoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull:{
          msg: `Fill this Column`
        },
        notEmpty: {
          msg: `Fill this Column`  
        }
      }
    },
  }, {
    sequelize,
    modelName: 'Stuff',
  });
  return Stuff;
};