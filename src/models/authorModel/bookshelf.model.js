const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.service");

const bookshelfModel = sequelize.define("bookshelf", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  book_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: "bookshelf",
  timestamps: true
});

module.exports = bookshelfModel;