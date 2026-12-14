'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Cart extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Cart.belongsTo(models.Stuff , {
        foreignKey: 'StuffId'
      })

      Cart.belongsTo(models.Booking , {
        foreignKey: 'BookingId'
      })
    }
  }
  Cart.init({
    BookingId: DataTypes.INTEGER,
    StuffId: DataTypes.INTEGER,
    qty: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    pricePerUnit: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Cart',
  });
  return Cart;
};