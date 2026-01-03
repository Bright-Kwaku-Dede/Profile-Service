const Profile = require('../models/Profile');

exports.getProfile = async (req, res) => {
  try {
    const userId = req.params.userId || req.userId;
    
    let profile = await Profile.getFullProfile(userId);
    
    if (!profile) {
      profile = await Profile.create(userId);
    }

    res.json({ profile });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { full_name, title, bio, location, website, avatar_url, github_url, linkedin_url, twitter_url } = req.body;

    let profile = await Profile.findByUserId(req.userId);
    
    if (!profile) {
      profile = await Profile.create(req.userId);
    }

    const updatedProfile = await Profile.update(req.userId, {
      full_name,
      title,
      bio,
      location,
      website,
      avatar_url,
      github_url,
      linkedin_url,
      twitter_url
    });

    res.json({ message: 'Profile updated successfully', profile: updatedProfile });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

exports.addSkill = async (req, res) => {
  try {
    const skill = await Profile.addSkill(req.userId, req.body);
    res.status(201).json({ message: 'Skill added successfully', skill });
  } catch (error) {
    console.error('Add skill error:', error);
    res.status(500).json({ error: 'Failed to add skill' });
  }
};

exports.getSkills = async (req, res) => {
  try {
    const userId = req.params.userId || req.userId;
    const skills = await Profile.getSkills(userId);
    res.json({ skills });
  } catch (error) {
    console.error('Get skills error:', error);
    res.status(500).json({ error: 'Failed to fetch skills' });
  }
};

exports.deleteSkill = async (req, res) => {
  try {
    const skill = await Profile.deleteSkill(req.params.skillId, req.userId);
    if (!skill) {
      return res.status(404).json({ error: 'Skill not found' });
    }
    res.json({ message: 'Skill deleted successfully' });
  } catch (error) {
    console.error('Delete skill error:', error);
    res.status(500).json({ error: 'Failed to delete skill' });
  }
};

exports.addExperience = async (req, res) => {
  try {
    const experience = await Profile.addExperience(req.userId, req.body);
    res.status(201).json({ message: 'Experience added successfully', experience });
  } catch (error) {
    console.error('Add experience error:', error);
    res.status(500).json({ error: 'Failed to add experience' });
  }
};

exports.getExperience = async (req, res) => {
  try {
    const userId = req.params.userId || req.userId;
    const experience = await Profile.getExperience(userId);
    res.json({ experience });
  } catch (error) {
    console.error('Get experience error:', error);
    res.status(500).json({ error: 'Failed to fetch experience' });
  }
};

exports.updateExperience = async (req, res) => {
  try {
    const experience = await Profile.updateExperience(req.params.experienceId, req.userId, req.body);
    if (!experience) {
      return res.status(404).json({ error: 'Experience not found' });
    }
    res.json({ message: 'Experience updated successfully', experience });
  } catch (error) {
    console.error('Update experience error:', error);
    res.status(500).json({ error: 'Failed to update experience' });
  }
};

exports.deleteExperience = async (req, res) => {
  try {
    const experience = await Profile.deleteExperience(req.params.experienceId, req.userId);
    if (!experience) {
      return res.status(404).json({ error: 'Experience not found' });
    }
    res.json({ message: 'Experience deleted successfully' });
  } catch (error) {
    console.error('Delete experience error:', error);
    res.status(500).json({ error: 'Failed to delete experience' });
  }
};

exports.addEducation = async (req, res) => {
  try {
    const education = await Profile.addEducation(req.userId, req.body);
    res.status(201).json({ message: 'Education added successfully', education });
  } catch (error) {
    console.error('Add education error:', error);
    res.status(500).json({ error: 'Failed to add education' });
  }
};

exports.getEducation = async (req, res) => {
  try {
    const userId = req.params.userId || req.userId;
    const education = await Profile.getEducation(userId);
    res.json({ education });
  } catch (error) {
    console.error('Get education error:', error);
    res.status(500).json({ error: 'Failed to fetch education' });
  }
};

exports.updateEducation = async (req, res) => {
  try {
    const education = await Profile.updateEducation(req.params.educationId, req.userId, req.body);
    if (!education) {
      return res.status(404).json({ error: 'Education not found' });
    }
    res.json({ message: 'Education updated successfully', education });
  } catch (error) {
    console.error('Update education error:', error);
    res.status(500).json({ error: 'Failed to update education' });
  }
};

exports.deleteEducation = async (req, res) => {
  try {
    const education = await Profile.deleteEducation(req.params.educationId, req.userId);
    if (!education) {
      return res.status(404).json({ error: 'Education not found' });
    }
    res.json({ message: 'Education deleted successfully' });
  } catch (error) {
    console.error('Delete education error:', error);
    res.status(500).json({ error: 'Failed to delete education' });
  }
};