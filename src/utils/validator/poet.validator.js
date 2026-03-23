const Joi = require("joi");

const createPoetValidator = Joi.object({
  author_fullname: Joi.string().min(3).max(100).required().messages({
   "string.empty": "Fullname bo'sh bo'lmasligi kerak",
    "string.min": "Fullname kamida 3 ta harf bo'lishi kerak"
  }),

  birth_date: Joi.date().required(),

  death_date: Joi.date().required(),

  country: Joi.string().min(2).max(100).required(),

  poet_image: Joi.string().uri().optional(),

  bio: Joi.string().required()
});

module.exports = { createPoetValidator };