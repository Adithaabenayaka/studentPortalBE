const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

// CORS configuration
app.use(cors({
	origin: process.env.CORS_ORIGIN || '*',
	methods: ['GET','POST','PUT','DELETE','OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization'],
	credentials: true
}));

app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
	const start = Date.now();
	const timestamp = new Date().toISOString();
	
	// Log incoming request
	console.log(`📍 [${timestamp}] ➡️  ${req.method} ${req.path}`);
	if (Object.keys(req.body).length > 0) {
		console.log(`   Body:`, req.body);
	}
	
	// Log response when finished
	res.on('finish', () => {
		const duration = Date.now() - start;
		console.log(`✅ [${timestamp}] ⬅️  ${req.method} ${req.path} - Status: ${res.statusCode} (${duration}ms)`);
	});
	
	next();
});

connectDB();

// Routes
app.use('/api/students', studentRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const auditRoutes = require('./routes/auditRoutes');
app.use('/api/audit-logs', auditRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
	console.error('❌ Error:', err.message);
	res.status(500).json({ error: err.message });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));