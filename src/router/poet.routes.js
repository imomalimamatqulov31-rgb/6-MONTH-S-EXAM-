const { Router } = require("express");
const poetController = require("../controllers/poet.controller");
const authGuard = require("../guard/auth.guard");
const adminGuard = require("../guard/admin.guard");

const poetRouter = Router()


poetRouter.post("/create", authGuard, adminGuard, poetController.CREATE_POET)
poetRouter.get("/all", authGuard, poetController.GET_POET)

poetRouter.route("/:id")
.get(authGuard, adminGuard, poetController.GET_POET)
.put(authGuard, adminGuard, poetController.UPDATE_POET)
.delete(authGuard, adminGuard, poetController.DELETE_POET)


module.exports = poetRouter