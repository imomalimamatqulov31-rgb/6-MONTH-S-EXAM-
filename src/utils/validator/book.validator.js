const Joi = require("joi");

const createBookValidator = Joi.object({
  book_name: Joi.string().min(3).max(100).required().messages({
   "string.empty": "Book name bo'sh bo'lmasligi kerak",
    "string.min": "Book name kamida 3 ta harf bo'lishi kerak"
  }),

  publish_year: Joi.date().required(),
  book_pages: Joi.number().required(),
  book_genre: Joi.string().required(),
  publisher: Joi.string().required(),
   poet_id: Joi.number().required(),


  poet_image: Joi.string().uri().optional(),


});

module.exports = { createBookValidator };