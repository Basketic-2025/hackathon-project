require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const mongoose = require('mongoose');

// Import Models
const FarmProfile = require('./src/models/FarmProfile');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'src'))); 

// Connect to MongoDB
// NOTE: Ideally, this URI comes from process.env.MONGO_URI
// For this MVP, I'll default to a local instance or ask the user for one.
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/greenfarm';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB Connection Error:', err));

// Redirect root to Landing Page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'index.html'));
});

// --- API Routes ---

// 1. Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'GreenFarm AI API is running' });
});

// 2. Farm Profile Routes (MongoDB)
app.get('/api/v1/profile', async (req, res) => {
    try {
        // For MVP, getting the most recent profile. 
        // In real app, filter by user ID.
        const profile = await FarmProfile.findOne().sort({ createdAt: -1 });
        res.json(profile || {});
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/v1/profile', async (req, res) => {
    try {
        const data = req.body;
        // Create new profile document
        const newProfile = new FarmProfile(data);
        await newProfile.save();
        console.log('Saved Profile to MongoDB:', newProfile);
        res.json({ message: 'Profile updated', profile: newProfile });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. Baseline Calculation (Hybrid Logic)
app.post('/api/v1/baseline/calculate', async (req, res) => {
    try {
        // Fetch latest profile from DB to ensure we calculate on saved data
        const profile = await FarmProfile.findOne().sort({ createdAt: -1 });
        
        if (!profile) {
            return res.status(400).json({ error: "No profile found to calculate baseline" });
        }

        const size = profile.size || 1;
        const fertilizer = profile.inputs?.fertilizer || 0; 
        const fuel = profile.inputs?.fuel || 0; 

        // Simple Coefficients
        const emissions = {
            fertilizer: fertilizer * 2.5,
            fuel: fuel * 2.7,
            livestock: size * 100,
            total: 0
        };
        emissions.total = emissions.fertilizer + emissions.fuel + emissions.livestock;

        const costs = {
            fertilizer: fertilizer * 1.2,
            fuel: fuel * 1.5,
            total: 0
        };
        costs.total = costs.fertilizer + costs.fuel;

        res.json({ emissions, costs });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. Chatbot Endpoint (Mock LLM)
app.post('/api/v1/chat/message', (req, res) => {
    const { message, language } = req.body;
    
    let reply = "I'm here to help you save money and reduce emissions.";
    const lowerMsg = message.toLowerCase();

    if (lowerMsg.includes('fertilizer')) {
        reply = "Using precision application for fertilizer can reduce usage by 15% without losing yield. Have you tried soil testing?";
    } else if (lowerMsg.includes('cost')) {
        reply = "Fuel and fertilizer are usually the biggest costs. We can reduce fuel use by optimizing tractor routes.";
    }

    setTimeout(() => {
        res.json({ text: reply, audio_url: null });
    }, 1000);
});

// --- Start Server ---
app.listen(PORT, () => {
    console.log(`GreenFarm AI Server running at http://localhost:${PORT}`);
});
