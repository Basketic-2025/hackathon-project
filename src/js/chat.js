/**
 * GreenFarm AI - Chat Logic
 * Handles text/voice input and renders messages.
 */

document.addEventListener('DOMContentLoaded', () => {
  const chatInput = document.querySelector('.chat-input-area input');
  const chatMessages = document.getElementById('chatMessages');
  const micBtn = document.querySelector('.chat-input-area .btn-mic');

  // Listen to store changes if we want to sync state
  // For MVP, we'll just manipulate DOM directly for speed, then sync state
  
  if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && chatInput.value.trim()) {
        sendMessage(chatInput.value);
        chatInput.value = '';
      }
    });
  }

  if (micBtn) {
    micBtn.addEventListener('click', () => {
      // Toggle listening state
      const isListening = micBtn.classList.contains('pulsing');
      if (isListening) {
        stopListening();
      } else {
        startListening();
      }
    });
  }

  function sendMessage(text) {
    // 1. Add User Message
    addBubble(text, 'user');

    // 2. Simulate AI Thinking delay
    // setTimeout(() => {
    //   // 3. Mock AI Response logic (replace with API call later)
    //   const response = getMockResponse(text);
    //   addBubble(response, 'ai');
    // }, 1000);

    // REAL API CALL
    window.api.sendMessage(text, 'en')
      .then(data => {
        addBubble(data.text, 'ai');
        // Future: Play audio if data.audio_url exists
      })
      .catch(err => {
        addBubble("Sorry, I'm having trouble connecting. Please try again.", 'system');
        console.error(err);
      });
  }

  function addBubble(text, type) {
    const div = document.createElement('div');
    div.className = `msg ${type}`;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function startListening() {
    micBtn.classList.add('pulsing');
    // Mock voice input
    addBubble("🎤 Listening...", 'system'); // Helper msg
    
    // Simulate end of speech after 3s
    setTimeout(() => {
      stopListening();
      sendMessage("How do I reduce fertilizer costs?");
    }, 3000);
  }

  function stopListening() {
    micBtn.classList.remove('pulsing');
    // Remove "Listening..." system msg if we added one
    const systemMsgs = document.querySelectorAll('.msg.system');
    systemMsgs.forEach(m => m.remove());
  }

  function getMockResponse(input) {
    const lower = input.toLowerCase();
    if (lower.includes('fertilizer')) {
      return "To reduce fertilizer costs, try split application. Apply 50% at planting and 50% when the crop is knee-high. This prevents waste.";
    } else if (lower.includes('cost') || lower.includes('money')) {
      return "Your biggest cost is imported Urea. Switching to local compost for 20% of your needs could save you $150.";
    } else {
      return "I can help you save money and reduce emissions. Try asking about your 'fertilizer' or 'fuel' usage.";
    }
  }
});

