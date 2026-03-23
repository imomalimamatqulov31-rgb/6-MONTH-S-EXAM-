require("dotenv").config();
const path = require("path")
const express = require("express");
const mainRouter = require("./router/main.routes");
const { dbConnection } = require("./lib/db.service");
const cookieParser = require("cookie-parser");
const fileUpload = require("express-fileupload");

dbConnection().catch(() => process.exit(1))

const app = express();
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(fileUpload())

app.use( "/users/photos", express.static( path.join( process.cwd(), "uploads", "userPhotos" ) ) );
app.use( "/poet/photos", express.static( path.join( process.cwd(), "uploads", "poetPhotos" ) ) );
app.use( "/poet/photos", express.static( path.join( process.cwd(), "uploads", "bookPhotos" ) ) );


app.use("/api", mainRouter)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on ${PORT}-PORT`)
)