const Joi = require('joi');

const validateBody = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    
    if (error) {
      res.status(400).json({
        status: '400',
        message: `Validation error: ${error.details[0]?.message}`,
      });
      return;
    }
    
    next();
  };
};

const validateQuery = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.query);
    
    if (error) {
      res.status(400).json({
        status: '400',
        message: `Validation error: ${error.details[0]?.message}`,
      });
      return;
    }
    
    next();
  };
};

module.exports = { validateBody, validateQuery };