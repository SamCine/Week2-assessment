 // Import required modules
require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// BONUS: Custom middleware to log requests
// ==========================================
const requestLogger = (req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} request to ${req.url}`);
    next(); // Moves to the next middleware or route
};
app.use(requestLogger);

// ==========================================
// MIDDLEWARE: JSON parsing
// ==========================================
app.use(express.json());

// ==========================================
// ROUTES
// ==========================================

// GET / -> Serve static HTML page
// By pointing express.static to the 'public' folder, it will automatically serve index.html at the root route ('/')
app.use(express.static(path.join(__dirname, 'public')));

// POST /user -> Accepts {name, email}; responds "Hello, [name]!"
// Includes error handling (400 for missing data)
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    // Check if data is missing
    if (!name || !email) {
        return res.status(400).json({ 
            error: 'Missing data: Both name and email are required.' 
        });
    }

    res.send(`Hello, ${name}!`);
});

// GET /user/:id -> "User [id] profile"
app.get('/user/:id', (req, res) => {
    const userId = req.params.id; // Extracts the :id parameter from the URL
    res.send(`User ${userId} profile`);
});

// ==========================================
// START SERVER
// ==========================================
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
  