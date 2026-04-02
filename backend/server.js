import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import helmet from 'helmet';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

// Import routes
import authRoutes from './routes/auth.js';
import projectRoutes from './routes/projects.js';
import adminRoutes from './routes/admin.js';
import adminManagementRoutes from './routes/adminManagement.js';
import publicRoutes from './routes/public.js';

// Import middleware
import { registerDefaultAdmin } from './middleware/adminInit.js';
import { apiLimiter, authLimiter, passwordLimiter, uploadLimiter } from './middleware/rateLimiter.js';
import { requestLogger, errorLogger } from './middleware/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Security Middleware
app.use(helmet()); // Set security HTTP headers

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Request logging
app.use(requestLogger);

// Rate limiting
app.use('/api/', apiLimiter); // General API limiter

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/admin/management', adminManagementRoutes);
app.use('/api/public', publicRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'IUO FYP HUB Backend is running' });
});

// Database Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/iuo-fyp-hub', {
  serverSelectionTimeoutMS: 5000,
})
  .then(async () => {
    console.log('✓ MongoDB Connected');
    // Initialize default admin
    await registerDefaultAdmin();
  })
  .catch((err) => {
    console.error('✗ MongoDB Connection Error:', err.message);
    process.exit(1);
  });

// Error handling middleware
app.use(errorLogger); // Log errors

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { error: err.message })
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 IUO FYP HUB Backend running on http://localhost:${PORT}`);
});

export default app;
