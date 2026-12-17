require('dotenv').config(); // load env variables first
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db.js');
const authRoutes = require('./routes/authRoutes.js');
const adminRoutes = require('./routes/adminRoutes.js');

const app = express();

connectDB();

app.use(helmet());                              // extra security headers
app.use(cors({ origin: process.env.CLIENT_URL })); // allow only our frontend
app.use(express.json());                        // parse JSON bodies (must be before routes)

app.use('/api/auth', authRoutes);               // routes come after the middleware
app.use('/api/admin',adminRoutes);
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'medivoice server is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`medivoice is listening at port ${PORT}`);
});