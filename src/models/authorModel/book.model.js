const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.service");

const bookModel = sequelize.define("books", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement:true
    },
    book_name: {
         type: DataTypes.STRING,
         allowNull: false
    },
    publish_year: {
        type: DataTypes.DATE,
        allowNull: false
    },
    book_pages: {
        type: DataTypes.INTEGER,
        allowNull: false

    },

    book_genre: {
     type: DataTypes.STRING,
     allowNull: false
    },

    book_image: {
        type: DataTypes.STRING
    },
    publisher: {
        type: DataTypes.STRING,
        allowNull: false
    },
     poet_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
         references: {
            model: "poets",
            key: "id"
        },
        onDelete: "CASCADE"
    },



},{
    tableName: "books",
    timestamps: true
})

module.exports = bookModel