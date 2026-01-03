const { body, validationResult } = require('express-validator');

const validateProfile = [
  body('full_name').optional().isLength({ min: 2, max: 255 }),
  body('title').optional().isLength({ max: 255 }),
  body('bio').optional().isLength({ max: 5000 }),
  body('email').optional().isEmail(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

const validateSkill = [
  body('skill_name').notEmpty().isLength({ max: 100 }),
  body('proficiency').optional().isIn(['Beginner', 'Intermediate', 'Advanced', 'Expert']),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

module.exports = {
  validateProfile,
  validateSkill
};