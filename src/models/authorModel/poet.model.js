const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.service");

const poetModel = sequelize.define("poets", {
      id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        author_fullname: {
            type: DataTypes.STRING,
            allowNull: false
            
        },
      birth_date: {
        type: DataTypes.DATE,
        allowNull: false
      },
      death_date: {
        type: DataTypes.DATE,
        allowNull: false
      },
      country: {
        type: DataTypes.STRING,
        allownull: false

      },
      poet_image: {
        type: DataTypes.STRING
      },
      bio: {
        type: DataTypes.TEXT,
        allownull: false
      }
}, {
    tableName: "poets",
    timestamps: false

})

module.exports = poetModel