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

  // --- Route Specific Logic ---
  const path = window.location.pathname;
  
  // Run common init (like loading user name)
  initCommon();

  if (path.includes('dashboard.html')) {
      initDashboard();
  } else if (path.includes('settings.html')) {
      initSettings();
  }
});

async function initCommon() {
    const elName = document.getElementById('user-name-display');
    const elAvatar = document.getElementById('user-avatar');
    try {
        const profile = await window.api.getProfile();
        if (profile && profile.name) {
            if (elName) elName.textContent = profile.name + "'s Farm";
            if (elAvatar) elAvatar.textContent = profile.name.charAt(0).toUpperCase();
        }
    } catch(e) { console.log('Could not load profile for header'); }
}

async function initDashboard() {
    console.log('Loading Dashboard Data...');
    try {
        const data = await window.api.calculateBaseline();
        if (data && data.emissions && data.costs) {
            const elEmissions = document.getElementById('stat-emissions');
            const elCosts = document.getElementById('stat-costs');
            const elSavings = document.getElementById('stat-savings');

            if (elEmissions) elEmissions.textContent = Math.round(data.emissions.total) + ' kg';
            if (elCosts) elCosts.textContent = '$' + Math.round(data.costs.total);
            if (elSavings) elSavings.textContent = '$' + Math.round(data.costs.total * 0.2);

            if (typeof renderCharts === 'function') {
                renderCharts(data.emissions);
            }
        }
    } catch (err) {
        console.error('Failed to load dashboard data:', err);
    }
}

async function initSettings() {
    const form = document.getElementById('settingsForm');
    if (!form) return;

    // Load current data
    try {
        const profile = await window.api.getProfile();
        if (profile) {
            if(document.getElementById('setting-name')) document.getElementById('setting-name').value = profile.name || '';
            if(document.getElementById('setting-location')) document.getElementById('setting-location').value = profile.location || '';
            if(document.getElementById('setting-size')) document.getElementById('setting-size').value = profile.size || 0;
            if(document.getElementById('setting-crops')) document.getElementById('setting-crops').value = (profile.crops || []).join(', ');
            
            if (profile.inputs) {
                if(document.getElementById('setting-fertilizer')) document.getElementById('setting-fertilizer').value = profile.inputs.fertilizer || 0;
                if(document.getElementById('setting-fuel')) document.getElementById('setting-fuel').value = profile.inputs.fuel || 0;
            }
        }
    } catch (err) { console.error('Failed to load settings', err); }

    // Save Handler
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = "Saving...";
        btn.disabled = true;

        const formData = {
            name: document.getElementById('setting-name').value,
            location: document.getElementById('setting-location').value,
            size: document.getElementById('setting-size').value,
            crops: document.getElementById('setting-crops').value.split(',').map(s => s.trim()),
            inputs: {
                fertilizer: document.getElementById('setting-fertilizer').value,
                fuel: document.getElementById('setting-fuel').value
            }
        };

        try {
            await window.api.updateProfile(formData);
            btn.textContent = "Saved!";
            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
                window.location.reload(); // Refresh to show new name in header
            }, 1000);
        } catch (err) {
            console.error(err);
            btn.textContent = "Error";
            btn.disabled = false;
        }
    });
}
