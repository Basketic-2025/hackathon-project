/**
 * GreenFarm AI - Charts Logic
 * Updates CSS-based charts with data.
 */

// Default empty render to prevent errors if called without data
document.addEventListener('DOMContentLoaded', () => {
  // Wait for app.js to call renderCharts with real data
});

function renderCharts(breakdown) {
  const chartContainer = document.querySelector('#emissionsChart .bar-chart-simple');
  
  if (!chartContainer) return;

  // If no data provided, show placeholder or return
  if (!breakdown) return;

  // 1. Transform backend data { fertilizer: 100, fuel: 50 } to Array format
  // Calculate total to get percentages
  const total = Object.values(breakdown).reduce((a, b) => a + b, 0);
  
  if (total === 0) {
      chartContainer.innerHTML = '<div class="text-center text-muted">No data available yet.</div>';
      return;
  }

  // Define colors for keys
  const colors = {
      fertilizer: '#E53935', // Red
      fuel: '#FB8C00',       // Orange
      livestock: '#43A047',  // Green
      energy: '#1E88E5'      // Blue
  };

  // Create array
  const data = Object.keys(breakdown)
      .filter(key => key !== 'total') // Skip total key
      .map(key => {
          const val = breakdown[key];
          const pct = Math.round((val / total) * 100);
          return {
              label: key.charAt(0).toUpperCase() + key.slice(1),
              value: pct,
              color: colors[key] || '#999'
          };
      })
      .sort((a, b) => b.value - a.value); // Sort highest first

  // 2. Render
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
