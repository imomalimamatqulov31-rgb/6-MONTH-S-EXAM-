const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.service");

const commentModel = sequelize.define("comments", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    comment_title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    book_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: "comments",
    timestamps: true
});

module.exports = commentModel;