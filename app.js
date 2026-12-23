const express = require('express');
const app = express();

const profileRoutes = require('./routes/profileRoutes');

const {
    notFound,
    errorHandler
} = require('./middleware/errorHandler');

const PORT = 3000;

app.use(express.json());

// Request logging
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Routes
app.use('/api/profiles', profileRoutes);

// 404 handler
app.use(notFound);

// Error handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});