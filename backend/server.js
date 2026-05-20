const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');
const { serveSwagger, setupSwagger } = require('./docs/swagger');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Body parser middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Enable CORS
app.use(cors());

// Swagger API Documentation Portal
app.use('/api-docs', serveSwagger, setupSwagger);

// Register API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));

// Root Endpoint Welcome Message
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to the Task Management REST API. Visit /api-docs for complete interactive documentation.',
  });
});

// Catch-all route (404 Not Found)
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    error: 'API Route Not Found. Verify the path and HTTP method.',
  });
});

// Centralized Global Error Handler Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Handle unhandled promise rejections gracefully
process.on('unhandledRejection', (err, promise) => {
  console.log(`Unhandled Rejection Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});
