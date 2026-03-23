const { globalError, ClientError } = require("shokhijakhon-error-handler");
const path = require("node:path");
const { createBookValidator } = require("../utils/validator/book.validator");
const { bookModel } = require("../models");

module.exports = {
    async CREATE_BOOK(req, res){
        try {
          const newBook = {...req.body};
            await createBookValidator.validateAsync(newBook)


    if (req.files?.book_image) {
      const file = req.files.book_image;
      const fileName = Date.now() + "_" + file.name;

      await file.mv(
        path.join(process.cwd(), "uploads", "bookPhotos", fileName)
      );

      newBook.book_image = fileName;
    }
            const insertBook = await bookModel.create(newBook)
            return res.status(201).json({message: "Book successfully created", status: 201})

            
        } catch (err) {
            return globalError(err, res)
        }
    },
      async GET_BOOK(req, res){
        try {
             const {id} = req.params;
            if(id){
                const findBook = await bookModel.findByPk(id)
             
                if(!findBook) throw new ClientError("Book not found", 404)
                    return res.json(findBook);
            }
      let books = await bookModel.findAll()
      res.json(books)

        } catch (err) {
            return globalError(err, res)
        }
    },
      async UPDATE_BOOK(req, res){
        try {
             const {id} = req.params;
            if(id){
                const findBook = await bookModel.findByPk(id);
                if(!findBook) throw new ClientError("Book not found", 404)
                    let updateData = req.body;
                await findBook.update(updateData)
                return res.status(200).json({message: "Book successfully updated", status: 200})
 }     
        } catch (err) {
            return globalError(err, res)
        }
    },
      async DELETE_BOOK(req, res){
        try {
               const {id} = req.params;
            if(id){
                const findBook = await bookModel.findByPk(id);
                if(!findBook) throw new ClientError("Book not found", 404)
                 await findBook.destroy()
   return  res.status(200).json({message: "Book successfully deleted", status: 200})}
            
        } catch (err) {
            return globalError(err, res)
        }
    }
}