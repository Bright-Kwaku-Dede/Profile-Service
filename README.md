# Profile Service

User profile management microservice for the DevPortfolio application. Handles user profiles, skills, experience, education, and social links.

## 🚀 Features

- Complete user profile management
- Skills and expertise tracking
- Work experience history
- Education background
- Social media links
- Portfolio customization
- Avatar/image upload
- Profile visibility settings
- Bio and about sections

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **Authentication:** JWT verification (via Auth Service)
- **Security:** Helmet, express-rate-limit
- **Validation:** express-validator

## 📋 Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## 🔧 Installation

1. Clone the repository:
\\\ash
git clone https://github.com/yourusername/profile-service.git
cd profile-service
\\\

2. Install dependencies:
\\\ash
npm install
\\\

3. Create a \.env\ file:
\\\nv
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/profile_db

MONGO_URI=mongodb://localhost:27017/profile-db
JWT_SECRET=your_strong_secret_here
JWT_EXPIRES_IN=7d

DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=profile_db

ALLOWED_ORIGINS=http://localhost:3000
\\\

4. Create the database:
\\\sql
CREATE DATABASE profile_db;
\\\

5. Start the service:
\\\ash
npm start
\\\

## 📡 API Endpoints

### Profile Management

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | \/api/profile\ | Get current user profile | Yes |
| GET | \/api/profile/:userId\ | Get user profile by ID | No |
| POST | \/api/profile\ | Create profile | Yes |
| PUT | \/api/profile\ | Update profile | Yes |
| DELETE | \/api/profile\ | Delete profile | Yes |

### Skills

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | \/api/profile/skills\ | Add skill | Yes |
| PUT | \/api/profile/skills/:id\ | Update skill | Yes |
| DELETE | \/api/profile/skills/:id\ | Delete skill | Yes |

### Experience

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | \/api/profile/experience\ | Add experience | Yes |
| PUT | \/api/profile/experience/:id\ | Update experience | Yes |
| DELETE | \/api/profile/experience/:id\ | Delete experience | Yes |

### Education

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | \/api/profile/education\ | Add education | Yes |
| PUT | \/api/profile/education/:id\ | Update education | Yes |
| DELETE | \/api/profile/education/:id\ | Delete education | Yes |

### Social Links

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | \/api/profile/social\ | Add social link | Yes |
| PUT | \/api/profile/social/:id\ | Update social link | Yes |
| DELETE | \/api/profile/social/:id\ | Delete social link | Yes |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | \/\ | Service health check |

## 📝 Example Requests

### Get Current User Profile
\\\ash
curl -X GET http://localhost:5000/api/profile \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
\\\

### Create/Update Profile
\\\ash
curl -X POST http://localhost:5000/api/profile \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -d '{
    "bio": "Full-stack developer passionate about building great applications",
    "title": "Senior Software Engineer",
    "location": "San Francisco, CA",
    "website": "https://johndoe.com",
    "avatar": "https://example.com/avatar.jpg"
  }'
\\\

### Add Skill
\\\ash
curl -X POST http://localhost:5000/api/profile/skills \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -d '{
    "name": "React",
    "level": "Expert",
    "years": 5
  }'
\\\

### Add Experience
\\\ash
curl -X POST http://localhost:5000/api/profile/experience \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -d '{
    "company": "Tech Corp",
    "position": "Senior Developer",
    "location": "San Francisco, CA",
    "startDate": "2020-01-01",
    "endDate": "2023-12-31",
    "current": false,
    "description": "Led development of microservices architecture"
  }'
\\\

### Add Education
\\\ash
curl -X POST http://localhost:5000/api/profile/education \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -d '{
    "school": "University of Technology",
    "degree": "Bachelor of Science",
    "field": "Computer Science",
    "startDate": "2015-09-01",
    "endDate": "2019-06-01",
    "grade": "3.8 GPA"
  }'
\\\

## 🗄️ Database Schema

### Profiles Table
\\\sql
CREATE TABLE profiles (
  id SERIAL PRIMARY KEY,
  user_id INTEGER UNIQUE NOT NULL,
  bio TEXT,
  title VARCHAR(255),
  location VARCHAR(255),
  website VARCHAR(500),
  avatar VARCHAR(500),
  github VARCHAR(255),
  linkedin VARCHAR(255),
  twitter VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\\\

### Skills Table
\\\sql
CREATE TABLE skills (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  name VARCHAR(100) NOT NULL,
  level VARCHAR(50),
  years INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\\\

### Experience Table
\\\sql
CREATE TABLE experience (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  company VARCHAR(255) NOT NULL,
  position VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  start_date DATE NOT NULL,
  end_date DATE,
  current BOOLEAN DEFAULT false,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\\\

### Education Table
\\\sql
CREATE TABLE education (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  school VARCHAR(255) NOT NULL,
  degree VARCHAR(255) NOT NULL,
  field VARCHAR(255),
  start_date DATE NOT NULL,
  end_date DATE,
  grade VARCHAR(50),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\\\

## 🔒 Security Features

- JWT token verification
- HTTP security headers with Helmet
- Rate limiting on write operations
- CORS configuration
- Input validation and sanitization
- SQL injection prevention with parameterized queries
- User authorization (users can only edit their own profiles)

## 🌐 Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| PORT | Server port | No | 5000 |
| NODE_ENV | Environment | No | development |
| DATABASE_URL | PostgreSQL connection | Yes | - |
| DB_USER | Database user | Yes | - |
| DB_PASSWORD | Database password | Yes | - |
| DB_HOST | Database host | No | localhost |
| DB_PORT | Database port | No | 5432 |
| DB_NAME | Database name | Yes | - |
| JWT_SECRET | JWT verification secret | Yes | - |
| JWT_EXPIRES_IN | Token expiration | No | 7d |
| ALLOWED_ORIGINS | CORS origins | No | * |

## 🚀 Deployment

### Railway/Render

1. Push to GitHub
2. Connect repository
3. Add environment variables
4. Add PostgreSQL database
5. Deploy!

### Docker

\\\dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
\\\

## 📊 Project Structure

\\\
profile-service/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── profileController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── validation.js
│   │   └── rateLimit.js
│   ├── models/
│   │   └── Profile.js
│   ├── routes/
│   │   └── profile.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
\\\

## 📄 License

MIT

## 👤 Author

Your Name
- GitHub: [@yourusername](https://github.com/yourusername)
