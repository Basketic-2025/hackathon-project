require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'src'))); // Serve static frontend files

// Redirect root to onboarding
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'onboarding.html'));
});

// --- In-Memory Database (MVP) ---
// In a real app, use SQLite/Postgres
let userProfile = {
    location: null,
    size: 0,
    crops: [],
    inputs: {}
};

let chatHistory = [];

// --- API Routes ---

// 1. Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'GreenFarm AI API is running' });
});

// 2. Farm Profile Routes
app.get('/api/v1/profile', (req, res) => {
    res.json(userProfile);
});

app.post('/api/v1/profile', (req, res) => {
    const data = req.body;
    // Basic merging of data
    userProfile = { ...userProfile, ...data };
    console.log('Updated Profile:', userProfile);
    res.json({ message: 'Profile updated', profile: userProfile });
});

// 3. Baseline Calculation (Mock Logic)
app.post('/api/v1/baseline/calculate', (req, res) => {
    // Mock logic: Estimate based on inputs
    // Real logic would use emissions factors
    const size = userProfile.size || 1;
    const fertilizer = userProfile.inputs?.fertilizer || 0; // kg
    const fuel = userProfile.inputs?.fuel || 0; // liters

    // Simple Coefficients
    const emissions = {
        fertilizer: fertilizer * 2.5, // kg CO2e
        fuel: fuel * 2.7,            // kg CO2e
        livestock: size * 100,       // rough estimate
        total: 0
    };
    emissions.total = emissions.fertilizer + emissions.fuel + emissions.livestock;

    const costs = {
        fertilizer: fertilizer * 1.2, // $ per kg
        fuel: fuel * 1.5,            // $ per liter
        total: 0
    };
    costs.total = costs.fertilizer + costs.fuel;

    res.json({ emissions, costs });
});

// 4. Chatbot Endpoint (Mock LLM)
app.post('/api/v1/chat/message', (req, res) => {
    const { message, language } = req.body;
    
    // Simple Keyword Matching for MVP
    let reply = "I'm here to help you save money and reduce emissions.";
    const lowerMsg = message.toLowerCase();

    if (lowerMsg.includes('fertilizer')) {
        reply = "Using precision application for fertilizer can reduce usage by 15% without losing yield. Have you tried soil testing?";
    } else if (lowerMsg.includes('cost')) {
        reply = "Fuel and fertilizer are usually the biggest costs. We can reduce fuel use by optimizing tractor routes.";
    }

    // Mock Latency
    setTimeout(() => {
        res.json({ 
            text: reply, 
            audio_url: null // In future, return URL to TTS file
        });
    }, 1000);
});

// --- Start Server ---
app.listen(PORT, () => {
    console.log(`GreenFarm AI Server running at http://localhost:${PORT}`);
});

