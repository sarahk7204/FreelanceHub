const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// serve the client folder as static files
// this means when someone visits http://localhost:3000 they get the frontend
app.use(express.static(path.join(__dirname, '../client')));

// api routes
const routes = require('./routes/servicesRoutes');
app.use('/api', routes);

// 404 handler for unknown api routes
app.use('/api/*', (req, res) => {
    res.status(404).json({ message: "API route not found" });
});

// global error handling middleware
// this catches any errors that happen in the routes
app.use((err, req, res, next) => {
    console.error("Server Error:", err.message);
    res.status(500).json({ message: "Something went wrong on the server" });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Open your browser and go to http://localhost:${PORT}`);
});