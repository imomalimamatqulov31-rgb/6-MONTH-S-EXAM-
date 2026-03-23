
const bookModel = require("./authorModel/book.model");
const bookshelfModel = require("./authorModel/bookshelf.model");
const commentModel = require("./authorModel/comment.model");
const poetModel = require("./authorModel/poet.model");
const userModel = require("./authorModel/user.model");

poetModel.hasMany(bookModel, { foreignKey: "poet_id"});

bookModel.belongsTo(poetModel, {foreignKey: "poet_id"});

bookModel.hasMany(commentModel, {foreignKey: "book_id"});

commentModel.belongsTo(bookModel, {foreignKey: "book_id"});

userModel.hasMany(bookshelfModel, { foreignKey: "user_id" });
bookshelfModel.belongsTo(userModel, { foreignKey: "user_id" });


bookModel.hasMany(bookshelfModel, { foreignKey: "book_id" });
bookshelfModel.belongsTo(bookModel, { foreignKey: "book_id" });

module.exports = {userModel, poetModel, bookModel, commentModel, bookshelfModel}
