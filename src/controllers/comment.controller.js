const { globalError, ClientError } = require("shokhijakhon-error-handler");
const { createCommentValidator } = require("../utils/validator/comment.validator");
const commentModel = require("../models/authorModel/comment.model");
const { bookModel } = require("../models");

module.exports = {
    async CREATE_COMMENT(req, res) {
        try {
            const newComment = {...req.body};

            await createCommentValidator.validateAsync(newComment);

            const insertComment = await commentModel.create({...newComment, user_id: req.user.sub});

            return res.status(201).json({ message: "Comment successfully created", status: 201});
        } catch (err) {
            return globalError(err, res);
        }
    },

    async GET_COMMENT(req, res) {
        try {
            const { id } = req.params;

            if (id) {
                const findComment = await commentModel.findByPk(id, {include: bookModel});

                if (!findComment)  throw new ClientError("Comment not found", 404);
                

                return res.status(200).json({status: 200, data: findComment});
            }

            const comments = await commentModel.findAll({include: bookModel});

            return res.status(200).json({ status: 200, data: comments });
        } catch (err) {
            return globalError(err, res);
        }
    },

    async UPDATE_COMMENT(req, res) {
        try {
            const { id } = req.params;
            const updatedComment = req.body;

            const findComment = await commentModel.findByPk(id);

            if (!findComment) 
                throw new ClientError("Comment not found", 404);
            

            await commentModel.update(updatedComment, 
             
            );

            return res.status(200).json({ message: "Comment successfully updated", status: 200 });
        } catch (err) {
            return globalError(err, res);
        }
    },

    async DELETE_COMMENT(req, res) {
        try {
            const { id } = req.params;

            const findComment = await commentModel.findByPk(id);

            if (!findComment)  throw new ClientError("Comment not found", 404);
            
             if(findComment.user_id !== req.user.sub) throw new ClientError("Forbidden", 403)
        

            await findComment.destroy();

            return res.status(200).json({message: "Comment successfully deleted", status: 200 });
        } catch (err) {
            return globalError(err, res);
        }
    }
};