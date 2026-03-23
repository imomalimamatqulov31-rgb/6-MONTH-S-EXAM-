const { Router } = require("express");
const bookController = require("../controllers/book.controller");
const authGuard = require("../guard/auth.guard");
const adminGuard = require("../guard/admin.guard");

const bookRouter = Router()
bookRouter.post("/create", authGuard,adminGuard, bookController.CREATE_BOOK)
bookRouter.get("/all", authGuard, bookController.GET_BOOK)

bookRouter.route("/:id")
.get(authGuard, adminGuard, bookController.GET_BOOK)
.put(authGuard, adminGuard, bookController.UPDATE_BOOK)
.delete(authGuard, adminGuard, bookController.DELETE_BOOK)

module.exports = bookRouter