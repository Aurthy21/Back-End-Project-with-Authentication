import { z } from 'zod';

export const validate = (schema) => (req, res, next) => {
  try {
    // 1. Validate body against schema
    schema.parse(req.body);
    
    // 2. If valid, move to controller
    next();
  } catch (error) {
    // 3. If invalid, return 400 error
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: error.errors.map(e => ({ 
        field: e.path.join('.'), 
        message: e.message 
      }))
    });
  }
};