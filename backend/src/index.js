const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');
const predictionRoutes = require('./routes/prediction');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ status: 'ok', service: 'credithealth-backend' }));

app.use('/api/auth', authRoutes);
app.use('/api/prediction', predictionRoutes);

const PORT = process.env.PORT || 4000;

console.log('Starting CreditHealth backend...');

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/credithealth', {
  // useNewUrlParser: true, useUnifiedTopology: true
})
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('Failed to connect to MongoDB, continuing without DB:', err.message || err);
    app.listen(PORT, () => console.log(`Server running (no DB) on port ${PORT}`));
  });
