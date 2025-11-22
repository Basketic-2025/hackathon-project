/**
 * GreenFarm AI - Charts Logic
 * Updates CSS-based charts with data from the Store.
 */

document.addEventListener('DOMContentLoaded', () => {
  // In a real app, we subscribe to store changes.
  // For MVP, we'll run this once on load.
  renderCharts();
  
  if (window.store) {
    window.store.subscribe((state) => {
        // If state changes, re-render charts
        // renderCharts(state);
    });
  }
});

function renderCharts() {
  // Example: Update Emission Hotspots based on data
  // This finds elements with .bar-fill and sets their width
  
  // Mock data (in reality, get from store)
  const data = [
    { label: 'Fertilizer', value: 60, color: '#E53935' },
    { label: 'Fuel', value: 25, color: '#FB8C00' },
    { label: 'Livestock', value: 15, color: '#43A047' }
  ];

  const chartContainer = document.querySelector('#emissionsChart .bar-chart-simple');
  
  if (chartContainer) {
    // Clear existing (if we were re-rendering)
    chartContainer.innerHTML = '';

    data.forEach(item => {
      const group = document.createElement('div');
      group.className = 'bar-group';
      
      group.innerHTML = `
        <div class="bar-label">${item.label}</div>
        <div class="bar-track">
            <div class="bar-fill" style="--target-width: ${item.value}%; background-color: ${item.color};"></div>
        </div>
        <div class="bar-value">${item.value}%</div>
      `;
      
      chartContainer.appendChild(group);
    });
  }
}

