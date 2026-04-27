const API_URL = 'http://localhost:5000/api/analytics';

async function fetchAnalytics() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        updateDashboard(data);
    } catch (error) {
        console.error('Error fetching analytics:', error);
        document.getElementById('loading').innerText = 'Failed to load data. Is the backend running?';
    }
}

function updateDashboard(data) {
    document.getElementById('loading').style.display = 'none';
    
    // Update Metrics
    document.getElementById('total-questions').innerText = data.length;
    
    const unresolvedCount = data.filter(item => item.intent === 'unresolved' || item.intent === 'unknown').length;
    document.getElementById('unresolved-queries').innerText = unresolvedCount;

    // Update Table
    const tbody = document.getElementById('table-body');
    tbody.innerHTML = ''; // Clear existing

    // Reverse to show newest first
    const recentData = [...data].reverse();

    recentData.forEach(item => {
        const tr = document.createElement('tr');
        
        const dateObj = new Date(item.timestamp);
        const dateStr = dateObj.toLocaleDateString() + ' ' + dateObj.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        const isResolved = item.intent !== 'unresolved' && item.intent !== 'unknown';
        const statusHtml = isResolved 
            ? `<span class="status-badge status-success">Answered</span>` 
            : `<span class="status-badge status-warning">Unresolved</span>`;

        tr.innerHTML = `
            <td>${dateStr}</td>
            <td><strong>${item.question}</strong></td>
            <td>${item.intent}</td>
            <td>${statusHtml}</td>
        `;
        
        tbody.appendChild(tr);
    });
}

// Initial fetch
fetchAnalytics();
