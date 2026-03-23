const { globalError, ClientError } = require("shokhijakhon-error-handler");
const { createBookshelfValidator } = require("../utils/validator/bookshelf.validator");
const bookshelfModel = require("../models/authorModel/bookshelf.model");
const bookModel = require("../models/authorModel/book.model");

module.exports = {
  async CREATE_BOOKSHELF(req, res) {
    try {
      const { book_id } = req.body;

      await createBookshelfValidator.validateAsync({ book_id });

      const findBook = await bookModel.findByPk(book_id);

      if (!findBook)  throw new ClientError("Book not found", 404);
      

      const findBookshelf = await bookshelfModel.findOne({ where: {book_id, user_id: req.user.sub }});
      if (findBookshelf) throw new ClientError("Book already exists in bookshelf", 400);
      

      const newBookshelf = await bookshelfModel.create({ book_id, user_id: req.user.sub });

      return res.status(201).json({ message: "Book successfully added to bookshelf", status: 201, });
    } catch (err) {
      return globalError(err, res);
    }
  },
async GET_MY_BOOKSHELF(req, res) {
  try {
    const { id } = req.params;

    if (id) {
      const findBookshelf = await bookshelfModel.findByPk(id, {include: bookModel});

      if (!findBookshelf) throw new ClientError("Bookshelf item not found", 404);
      

      if (findBookshelf.user_id !== req.user.sub) {
        throw new ClientError("Forbidden", 403);
      }

      return res.status(200).json({
        status: 200,
        data: findBookshelf
      });
    }

    const books = await bookshelfModel.findAll({
      where: { user_id: req.user.sub }, include: bookModel
    });

    return res.status(200).json({
      message: "My bookshelf",
      status: 200,
      data: books
    });
  } catch (err) {
    return globalError(err, res);
  }
},
 async DELETE_BOOKSHELF(req, res) {
  try {
    const { id } = req.params;

    const findBookshelf = await bookshelfModel.findByPk(id);

    if (!findBookshelf) {
      throw new ClientError("Bookshelf item not found", 404);
    }

    if (findBookshelf.user_id !== req.user.sub) {
      throw new ClientError("Forbidden", 403);
    }

    await findBookshelf.destroy();

    return res.status(200).json({
      message: "Book successfully removed from bookshelf",
      status: 200
    });
  } catch (err) {
    return globalError(err, res);
  }
}
};