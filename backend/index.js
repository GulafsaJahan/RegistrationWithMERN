require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/db');
const locationRoutes = require('./routes/locationRoutes');
const userRoutes = require('./routes/userRoutes');
const app = express();

db.once('open', () => console.log('DB connected'));
app.use(cors());
app.use(express.json());
app.use('/api/locations', locationRoutes);
console.log("Hello Users")
app.use('/users', userRoutes);
app.use('/api', userRoutes);
app.use('/uploads', express.static('uploads'));
const port = process.env.PORT;
app.listen(port, () => console.log('Server running on port', port));

