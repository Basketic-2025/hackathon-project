/**
 * GreenFarm AI - Main App Logic
 * Handles navigation, interactions, and initialization.
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('GreenFarm AI Initialized');

  // --- Global UI Listeners ---

  // Chat Toggle (FAB)
  const fabMic = document.getElementById('fabMic');
  const chatWidget = document.getElementById('chatWidget');
  const btnCloseChat = document.querySelector('.btn-close');

  if (fabMic && chatWidget) {
    fabMic.addEventListener('click', () => {
      window.store.toggleChat(true);
      chatWidget.classList.remove('closed');
      fabMic.style.transform = 'scale(0)'; // Hide FAB when chat is open
    });
  }

  if (btnCloseChat) {
    btnCloseChat.addEventListener('click', () => {
      window.store.toggleChat(false);
      chatWidget.classList.add('closed');
      fabMic.style.transform = 'scale(1)'; // Show FAB
    });
  }

  // Onboarding Logic (if on onboarding page)
  const progressBar = document.getElementById('progressBar');
  if (progressBar) {
    // We are in onboarding
    setupOnboarding();
  }
});

function setupOnboarding() {
  // Simple step wizard logic
  let currentStep = 1;
  
  window.nextStep = function(step) {
    // In a real app, we would validate input first
    const currentDiv = document.getElementById(`step-${currentStep}`);
    
    // Fake transition for prototype
    if (currentDiv) {
      currentDiv.style.opacity = '0';
      setTimeout(() => {
        currentDiv.style.display = 'none';
        // Load next step (mocking HTML injection for now)
        // Ideally we would have all steps in HTML and toggle visibility
        // For MVP, let's just redirect to Dashboard if it's step 2
        if (step === 2) {
           window.location.href = 'dashboard.html';
        }
      }, 300);
    }
  };
}

