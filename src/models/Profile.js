const pool = require('../config/database');

class Profile {
  static async createTables() {
    const profileTable = `
      CREATE TABLE IF NOT EXISTS profiles (
        id SERIAL PRIMARY KEY,
        user_id INTEGER UNIQUE NOT NULL,
        full_name VARCHAR(255),
        title VARCHAR(255),
        bio TEXT,
        location VARCHAR(255),
        website VARCHAR(255),
        avatar_url VARCHAR(500),
        github_url VARCHAR(255),
        linkedin_url VARCHAR(255),
        twitter_url VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    const skillsTable = `
      CREATE TABLE IF NOT EXISTS skills (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL,
        skill_name VARCHAR(100) NOT NULL,
        proficiency VARCHAR(50),
        category VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES profiles(user_id) ON DELETE CASCADE
      );
    `;

    const experienceTable = `
      CREATE TABLE IF NOT EXISTS experiences (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL,
        company VARCHAR(255) NOT NULL,
        position VARCHAR(255) NOT NULL,
        description TEXT,
        start_date DATE NOT NULL,
        end_date DATE,
        is_current BOOLEAN DEFAULT false,
        location VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES profiles(user_id) ON DELETE CASCADE
      );
    `;

    const educationTable = `
      CREATE TABLE IF NOT EXISTS education (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL,
        institution VARCHAR(255) NOT NULL,
        degree VARCHAR(255) NOT NULL,
        field_of_study VARCHAR(255),
        start_date DATE NOT NULL,
        end_date DATE,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES profiles(user_id) ON DELETE CASCADE
      );
    `;

    await pool.query(profileTable);
    await pool.query(skillsTable);
    await pool.query(experienceTable);
    await pool.query(educationTable);
  }

  static async create(userId) {
    const query = `
      INSERT INTO profiles (user_id)
      VALUES ($1)
      RETURNING *
    `;
    const result = await pool.query(query, [userId]);
    return result.rows[0];
  }

  static async findByUserId(userId) {
    const query = 'SELECT * FROM profiles WHERE user_id = $1';
    const result = await pool.query(query, [userId]);
    return result.rows[0];
  }

  static async update(userId, data) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    Object.keys(data).forEach(key => {
      if (data[key] !== undefined) {
        fields.push(`${key} = $${paramCount}`);
        values.push(data[key]);
        paramCount++;
      }
    });

    if (fields.length === 0) return null;

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(userId);

    const query = `
      UPDATE profiles 
      SET ${fields.join(', ')}
      WHERE user_id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async getFullProfile(userId) {
    const profile = await this.findByUserId(userId);
    if (!profile) return null;

    const [skills, experience, education] = await Promise.all([
      this.getSkills(userId),
      this.getExperience(userId),
      this.getEducation(userId)
    ]);

    return {
      ...profile,
      skills,
      experience,
      education
    };
  }

  // Skills
  static async addSkill(userId, skillData) {
    const query = `
      INSERT INTO skills (user_id, skill_name, proficiency, category)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const result = await pool.query(query, [
      userId,
      skillData.skill_name,
      skillData.proficiency,
      skillData.category
    ]);
    return result.rows[0];
  }

  static async getSkills(userId) {
    const query = 'SELECT * FROM skills WHERE user_id = $1 ORDER BY created_at DESC';
    const result = await pool.query(query, [userId]);
    return result.rows;
  }

  static async deleteSkill(skillId, userId) {
    const query = 'DELETE FROM skills WHERE id = $1 AND user_id = $2 RETURNING *';
    const result = await pool.query(query, [skillId, userId]);
    return result.rows[0];
  }

  // Experience
  static async addExperience(userId, experienceData) {
    const query = `
      INSERT INTO experiences (user_id, company, position, description, start_date, end_date, is_current, location)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;
    const result = await pool.query(query, [
      userId,
      experienceData.company,
      experienceData.position,
      experienceData.description,
      experienceData.start_date,
      experienceData.end_date,
      experienceData.is_current,
      experienceData.location
    ]);
    return result.rows[0];
  }

  static async getExperience(userId) {
    const query = 'SELECT * FROM experiences WHERE user_id = $1 ORDER BY start_date DESC';
    const result = await pool.query(query, [userId]);
    return result.rows;
  }

  static async updateExperience(experienceId, userId, data) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    Object.keys(data).forEach(key => {
      if (data[key] !== undefined) {
        fields.push(`${key} = $${paramCount}`);
        values.push(data[key]);
        paramCount++;
      }
    });

    values.push(experienceId, userId);

    const query = `
      UPDATE experiences 
      SET ${fields.join(', ')}
      WHERE id = $${paramCount} AND user_id = $${paramCount + 1}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async deleteExperience(experienceId, userId) {
    const query = 'DELETE FROM experiences WHERE id = $1 AND user_id = $2 RETURNING *';
    const result = await pool.query(query, [experienceId, userId]);
    return result.rows[0];
  }

  // Education
  static async addEducation(userId, educationData) {
    const query = `
      INSERT INTO education (user_id, institution, degree, field_of_study, start_date, end_date, description)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;
    const result = await pool.query(query, [
      userId,
      educationData.institution,
      educationData.degree,
      educationData.field_of_study,
      educationData.start_date,
      educationData.end_date,
      educationData.description
    ]);
    return result.rows[0];
  }

  static async getEducation(userId) {
    const query = 'SELECT * FROM education WHERE user_id = $1 ORDER BY start_date DESC';
    const result = await pool.query(query, [userId]);
    return result.rows;
  }

  static async updateEducation(educationId, userId, data) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    Object.keys(data).forEach(key => {
      if (data[key] !== undefined) {
        fields.push(`${key} = $${paramCount}`);
        values.push(data[key]);
        paramCount++;
      }
    });

    values.push(educationId, userId);

    const query = `
      UPDATE education 
      SET ${fields.join(', ')}
      WHERE id = $${paramCount} AND user_id = $${paramCount + 1}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async deleteEducation(educationId, userId) {
    const query = 'DELETE FROM education WHERE id = $1 AND user_id = $2 RETURNING *';
    const result = await pool.query(query, [educationId, userId]);
    return result.rows[0];
  }
}

module.exports = Profile;