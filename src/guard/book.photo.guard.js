const app = require("converter-mb");

const path = require("path");
const { globalError, ClientError } = require("shokhijakhon-error-handler");
const { v4 } = require("uuid");


module.exports = (req, res, next) => {
    const allowedFormats = [".png", ".jpeg", ".jpg"];
    const allowedFileSize = 5 
    
    try{
        let bookImage = req.files?.book_image
        let currentImasgeExt = path.extname(bookImage.name);

        if(!allowedFormats.includes(currentImasgeExt)) {
            throw new ClientError("Invalid image format", 400)
        }
    const currentFileSize = app.bits(bookImage.size) / (8 * 1024 * 1024);    
    if(currentFileSize > allowedFileSize) 
        throw new ClientError("Image size is too large", 400)
        req.filename = v4() + bookImage.name
    
         return next()

    }catch(err){
        return globalError(err, res)
    }
}