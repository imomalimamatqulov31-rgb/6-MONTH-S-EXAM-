const { Router } = require("express");
const authRouter = require("./auth.routes");
const poetRouter = require("./poet.routes");
const bookRouter = require("./book.routes");
const commentRouter = require("./comment.routes");
const bookshelfRouter = require("./bookshelf.routes");


const mainRouter = Router()

mainRouter.use("/users", authRouter)
mainRouter.use("/poets", poetRouter )
mainRouter.use("/books", bookRouter)
mainRouter.use("/comments", commentRouter)
mainRouter.use("/bookshelf", bookshelfRouter)

module.exports = mainRouter