const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
// Allow Authorization header for browser requests
app.use(cors({
	origin: true,
	methods: ['GET','POST','PUT','DELETE','OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization']
}));
// preflight handled by cors middleware
app.use(express.json());

connectDB();

app.use('/api/students', studentRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const auditRoutes = require('./routes/auditRoutes');
app.use('/api/audit-logs', auditRoutes);