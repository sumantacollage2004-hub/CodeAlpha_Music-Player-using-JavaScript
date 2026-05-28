// Chart.js defaults
Chart.defaults.color = '#6b7280';
Chart.defaults.borderColor = '#1e2432';
Chart.defaults.font.family = "'IBM Plex Mono', monospace";

const GOLD = '#c8a96e';
const TEAL = '#4fd1c5';
const RED  = '#fc8181';
const GREEN= '#48bb78';
const YELLOW='#f6e05e';
const SURFACE='#181c24';

// ── SPARKLINES ─────────────────────────────────────────────────────────────

function makeSparkline(id, data, color) {
  const ctx = document.getElementById(id);
  if (!ctx) return;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.map((_, i) => i),
      datasets: [{
        data,
        borderColor: color,
        borderWidth: 1.5,
        pointRadius: 0,
        fill: true,
        backgroundColor: color + '18',
        tension: 0.4,
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      scales: { x: { display: false }, y: { display: false } },
      animation: { duration: 800, easing: 'easeOutQuart' }
    }
  });
}

// TCS — downtrend from ~4400 to ~3540 with bounce
makeSparkline('tcsSparkline',
  [4420,4380,4300,4150,3980,3870,3760,3650,3540,3480,3510,3540], RED);

// INFY — sharper downtrend
makeSparkline('infySparkline',
  [1680,1640,1580,1490,1380,1270,1190,1120,1089,1120,1142,1142], RED);

// RELIANCE — positive trend
makeSparkline('relSparkline',
  [1420,1380,1450,1510,1480,1540,1560,1590,1620,1580,1592,1592], GREEN);

// ── 12-MONTH NORMALISED PRICE CHART ────────────────────────────────────────

const months = ['May\'25','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan\'26','Feb','Mar','Apr','May\'26'];

new Chart(document.getElementById('priceChart'), {
  type: 'line',
  data: {
    labels: months,
    datasets: [
      {
        label: 'TCS',
        data: [100, 98.2, 96.5, 94.1, 91.3, 88.6, 85.4, 87.2, 84.1, 83.0, 82.1, 81.4, 80.1],
        borderColor: GOLD,
        backgroundColor: GOLD + '15',
        borderWidth: 2,
        pointRadius: 3,
        pointBackgroundColor: GOLD,
        tension: 0.4,
        fill: false,
      },
      {
        label: 'INFY',
        data: [100, 96.3, 92.1, 88.0, 82.5, 78.3, 74.0, 71.4, 68.1, 67.5, 68.0, 68.6, 67.9],
        borderColor: RED,
        backgroundColor: RED + '15',
        borderWidth: 2,
        pointRadius: 3,
        pointBackgroundColor: RED,
        tension: 0.4,
        fill: false,
      },
      {
        label: 'RELIANCE',
        data: [100, 101.4, 103.2, 105.8, 104.1, 107.3, 109.2, 111.4, 108.9, 110.2, 111.3, 112.0, 111.3],
        borderColor: TEAL,
        backgroundColor: TEAL + '15',
        borderWidth: 2,
        pointRadius: 3,
        pointBackgroundColor: TEAL,
        tension: 0.4,
        fill: false,
      }
    ]
  },
  options: {
    responsive: true,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: { color: '#9ca3af', boxWidth: 14, padding: 20, font: { size: 11 } }
      },
      tooltip: {
        backgroundColor: '#111318',
        borderColor: '#1e2432',
        borderWidth: 1,
        titleColor: '#c8a96e',
        bodyColor: '#e8eaf0',
        callbacks: {
          label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(1)}`
        }
      }
    },
    scales: {
      x: { grid: { color: '#1e2432' }, ticks: { color: '#6b7280', font: { size: 10 } } },
      y: {
        grid: { color: '#1e2432' },
        ticks: { color: '#6b7280', font: { size: 10 }, callback: v => v + '' },
        title: { display: true, text: 'Indexed Return (Base 100)', color: '#6b7280', font: { size: 10 } }
      }
    }
  }
});

// ── PE RATIO CHART ──────────────────────────────────────────────────────────

new Chart(document.getElementById('peChart'), {
  type: 'bar',
  data: {
    labels: ['TCS', 'INFY', 'RELIANCE', 'Sector Avg\n(IT)', '5Y Avg\n(TCS)'],
    datasets: [{
      label: 'P/E Ratio',
      data: [21.85, 15.39, 23.4, 24.0, 28.0],
      backgroundColor: [GOLD + 'cc', RED + 'cc', TEAL + 'cc', '#555' + 'cc', '#777' + 'cc'],
      borderColor: [GOLD, RED, TEAL, '#555', '#777'],
      borderWidth: 1,
      borderRadius: 4,
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#111318',
        borderColor: '#1e2432',
        borderWidth: 1,
        titleColor: '#c8a96e',
        bodyColor: '#e8eaf0',
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#6b7280', font: { size: 10 } } },
      y: {
        grid: { color: '#1e2432' },
        ticks: { color: '#6b7280', font: { size: 10 } },
        beginAtZero: true,
        max: 35
      }
    }
  }
});

// ── MARKET CAP CHART ────────────────────────────────────────────────────────

new Chart(document.getElementById('mcapChart'), {
  type: 'doughnut',
  data: {
    labels: ['Reliance (₹18.75L Cr)', 'TCS (₹12.8L Cr)', 'Infosys (₹4.85L Cr)'],
    datasets: [{
      data: [18.75, 12.8, 4.85],
      backgroundColor: [TEAL + 'cc', GOLD + 'cc', RED + 'cc'],
      borderColor: [TEAL, GOLD, RED],
      borderWidth: 2,
      hoverOffset: 8,
    }]
  },
  options: {
    responsive: true,
    cutout: '65%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#9ca3af', boxWidth: 12, padding: 12, font: { size: 10 } }
      },
      tooltip: {
        backgroundColor: '#111318',
        borderColor: '#1e2432',
        borderWidth: 1,
        titleColor: '#c8a96e',
        bodyColor: '#e8eaf0',
        callbacks: { label: ctx => ` ₹${ctx.parsed}L Cr` }
      }
    }
  }
});

// ── RADAR CHART ─────────────────────────────────────────────────────────────

new Chart(document.getElementById('radarChart'), {
  type: 'radar',
  data: {
    labels: ['Revenue Growth', 'Net Margin', 'ROE', 'Dividend Yield', 'EPS Growth', 'Valuation Score'],
    datasets: [
      {
        label: 'TCS',
        data: [72, 78, 68, 55, 65, 82],
        borderColor: GOLD,
        backgroundColor: GOLD + '25',
        borderWidth: 2,
        pointBackgroundColor: GOLD,
        pointRadius: 4,
      },
      {
        label: 'INFY',
        data: [58, 65, 58, 75, 52, 70],
        borderColor: RED,
        backgroundColor: RED + '20',
        borderWidth: 2,
        pointBackgroundColor: RED,
        pointRadius: 4,
      },
      {
        label: 'RELIANCE',
        data: [88, 52, 72, 20, 75, 65],
        borderColor: TEAL,
        backgroundColor: TEAL + '20',
        borderWidth: 2,
        pointBackgroundColor: TEAL,
        pointRadius: 4,
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#9ca3af', boxWidth: 14, padding: 20, font: { size: 11 } }
      },
      tooltip: {
        backgroundColor: '#111318',
        borderColor: '#1e2432',
        borderWidth: 1,
        titleColor: '#c8a96e',
        bodyColor: '#e8eaf0',
      }
    },
    scales: {
      r: {
        angleLines: { color: '#1e2432' },
        grid: { color: '#1e2432' },
        pointLabels: { color: '#9ca3af', font: { size: 11 } },
        ticks: { display: false },
        min: 0,
        max: 100,
      }
    }
  }
});