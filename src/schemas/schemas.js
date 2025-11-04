const Joi = require('joi');

const GetNotesIdSchema = Joi.object({
  id: Joi.number().integer().required()
});

const PostNotesSchema = Joi.object({
  id: Joi.number().integer().optional().allow(null), 
  title: Joi.string().optional().allow(null), 
  content: Joi.string().optional().allow(null), 
  is_archived: Joi.number().integer().optional().allow(null), 
  created_at: Joi.string().optional().allow(null)
  
});

const PutNotesIdSchema = Joi.object({
  id: Joi.number().integer().required(),
  title: Joi.string().optional().allow(null), 
  content: Joi.string().optional().allow(null), 
  is_archived: Joi.number().integer().optional().allow(null), 
  created_at: Joi.string().optional().allow(null)
  
});

const DeleteNotesIdSchema = Joi.object({
  id: Joi.number().integer().required()
});



module.exports = {

  GetNotesIdSchema,
  PostNotesSchema,
  PutNotesIdSchema,
  DeleteNotesIdSchema
};