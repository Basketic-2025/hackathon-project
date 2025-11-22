/**
 * GreenFarm AI - API Client
 * Handles all communication with the backend.
 */

const API_BASE = '/api/v1';

const api = {
  // Profile
  getProfile: async () => {
    const res = await fetch(`${API_BASE}/profile`);
    return res.json();
  },

  updateProfile: async (data) => {
    const res = await fetch(`${API_BASE}/profile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  // Baseline
  calculateBaseline: async () => {
    const res = await fetch(`${API_BASE}/baseline/calculate`, { method: 'POST' });
    return res.json();
  },

  // Chat
  sendMessage: async (message, language = 'en') => {
    const res = await fetch(`${API_BASE}/chat/message`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, language })
    });
    return res.json();
  }
};

// Expose to global scope for now (or use modules)
window.api = api;

