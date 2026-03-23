const { globalError, ClientError } = require("shokhijakhon-error-handler");
const { createPoetValidator } = require("../utils/validator/poet.validator");
const { poetModel, bookModel } = require("../models");
const path = require("node:path");

module.exports = {
    async CREATE_POET(req, res){
        try {
          const newPoet = {...req.body};
            await createPoetValidator.validateAsync(newPoet)

    if (req.files?.poet_image) {
      const file = req.files.poet_image;
      const fileName = Date.now() + "_" + file.name;

      await file.mv(
        path.join(process.cwd(), "uploads", "poetPhotos", fileName)
      );

      newPoet.poet_image = fileName;
    }
            const insertPoet = await poetModel.create(newPoet)
            return res.status(201).json({message: "Poet successfully created", status: 201})

            
        } catch (err) {
            return globalError(err, res)
        }
    },
      async GET_POET(req, res){
        try {
             const {id} = req.params;
            if(id){
                const findPoet = await poetModel.findByPk(id, {include: bookModel})
             
                if(!findPoet) throw new ClientError("Poet not found", 404)
                    return res.json(findPoet);
            }
      let poets = await poetModel.findAll({include: bookModel})
      res.json(poets)

        } catch (err) {
            return globalError(err, res)
        }
    },
      async UPDATE_POET(req, res){
        try {
             const {id} = req.params;
            if(id){
                const findPoet = await poetModel.findByPk(id);
                if(!findPoet) throw new ClientError("Poet not found", 404)
                    let updateData = req.body;
                await findPoet.update(updateData)
                return res.status(200).json({message: "Poet successfully updated", status: 200})
 }     
        } catch (err) {
            return globalError(err, res)
        }
    },
      async DELETE_POET(req, res){
        try {
               const {id} = req.params;
            if(id){
                const findPoet = await poetModel.findByPk(id);
                if(!findPoet) throw new ClientError("Poet not found", 404)
                 await findPoet.destroy()
    res.status(200).json({message: "Poet successfully deleted", status: 200})}
            
        } catch (err) {
            return globalError(err, res)
        }
    }
}