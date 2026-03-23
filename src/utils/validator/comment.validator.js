const Joi = require("joi");

const createCommentValidator = Joi.object({
  comment_title: Joi.string().min(3).max(100).required().messages({
   "string.empty": "Comment's title bo'sh bo'lmasligi kerak",
    "string.min": "Comment's title  3 ta harf bo'lishi kerak"
  }),


 book_id: Joi.number().required(),





});

module.exports = { createCommentValidator };