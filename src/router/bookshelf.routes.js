const { Router } = require("express");
const bookshelfController = require("../controllers/bookshelf.controller");
const authGuard = require("../guard/auth.guard");

const bookshelfRouter = Router()

bookshelfRouter.post("/create", authGuard, bookshelfController.CREATE_BOOKSHELF)
bookshelfRouter.get("/all",authGuard, bookshelfController.GET_MY_BOOKSHELF)


bookshelfRouter.route("/:id")
.get(authGuard, bookshelfController.GET_MY_BOOKSHELF)
.delete(authGuard, bookshelfController.DELETE_BOOKSHELF)

module.exports = bookshelfRouter