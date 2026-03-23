const Joi = require("joi");

const createBookshelfValidator = Joi.object({
book_id: Joi.number().required()
  })

module.exports = { createBookshelfValidator };