const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const { authenticate } = require('../middleware/auth');
const { validateProfile, validateSkill } = require('../middleware/validation');

// Profile routes
router.get('/user/:userId', profileController.getProfile);
router.get('/me', authenticate, profileController.getProfile);
router.put('/me', authenticate, validateProfile, profileController.updateProfile);

// Skills routes
router.post('/skills', authenticate, validateSkill, profileController.addSkill);
router.get('/skills', authenticate, profileController.getSkills);
router.get('/user/:userId/skills', profileController.getSkills);
router.delete('/skills/:skillId', authenticate, profileController.deleteSkill);

// Experience routes
router.post('/experience', authenticate, profileController.addExperience);
router.get('/experience', authenticate, profileController.getExperience);
router.get('/user/:userId/experience', profileController.getExperience);
router.put('/experience/:experienceId', authenticate, profileController.updateExperience);
router.delete('/experience/:experienceId', authenticate, profileController.deleteExperience);

// Education routes
router.post('/education', authenticate, profileController.addEducation);
router.get('/education', authenticate, profileController.getEducation);
router.get('/user/:userId/education', profileController.getEducation);
router.put('/education/:educationId', authenticate, profileController.updateEducation);
router.delete('/education/:educationId', authenticate, profileController.deleteEducation);

router.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'profile-service' });
});

module.exports = router;