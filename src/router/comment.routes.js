const { Router } = require("express");
const commentController = require("../controllers/comment.controller");
const authGuard = require("../guard/auth.guard");

const commentRouter = Router()
commentRouter.post("/create", authGuard, commentController.CREATE_COMMENT)
commentRouter.get("/all", authGuard, commentController.GET_COMMENT)

commentRouter.route("/:id")
.get(authGuard, commentController.GET_COMMENT)
.put(authGuard, commentController.UPDATE_COMMENT)
.delete(authGuard, commentController.DELETE_COMMENT)

module.exports = commentRouter