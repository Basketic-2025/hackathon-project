/**
 * GreenFarm AI - Simple State Management
 * Uses a Pub/Sub pattern to react to changes without a framework.
 */

const initialState = {
  user: {
    name: "Farmer",
    language: "en",
    location: null
  },
  farm: {
    size: 0,
    unit: "hectares",
    crops: [],
    inputs: {}
  },
  chat: {
    isOpen: false,
    messages: []
  }
};

class Store {
  constructor(initial) {
    this.state = JSON.parse(JSON.stringify(initial));
    this.listeners = [];
  }

  getState() {
    return this.state;
  }

  // Update state and notify listeners
  setState(partialState) {
    this.state = { ...this.state, ...partialState };
    this.notify();
  }

  // Specific updaters
  updateFarm(key, value) {
    this.state.farm = { ...this.state.farm, [key]: value };
    this.notify();
  }

  addChatMessage(msg) {
    this.state.chat.messages.push(msg);
    this.notify();
  }

  toggleChat(isOpen) {
    this.state.chat.isOpen = isOpen !== undefined ? isOpen : !this.state.chat.isOpen;
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(listener => listener(this.state));
  }
}

// Initialize global store
window.store = new Store(initialState);

