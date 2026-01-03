require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const profileRoutes = require('./routes/profile');
const Profile = require('./models/Profile');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(helmet());
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/profile', profileRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Profile Service API', version: '1.0.0' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const startServer = async () => {
  try {
    await Profile.createTables();
    console.log('Database tables initialized');

    app.listen(PORT, () => {
      console.log(`Profile Service running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();