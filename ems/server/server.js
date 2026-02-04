
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');


dotenv.config();


const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json()); 


app.use('/api/auth', authRoutes);
app.use('/api', taskRoutes); 

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ems')
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});