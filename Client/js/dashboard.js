function renderDashboardList(containerId, items, emptyMessage) {
    const container = document.getElementById(containerId);

    if (items.length === 0) {
        container.innerHTML = `<p class="empty-msg">${emptyMessage}</p>`;
        return;
    }

    container.innerHTML = items.map(s => `
        <div class="dashboard-item">
            <div>
                <div class="dashboard-item-title">${s.title}</div>
                <div style="font-size:0.78rem; color: var(--text-muted)">${s.category} • by ${s.seller || 'Unknown'}</div>
            </div>
            <span class="dashboard-item-price">$${s.price}</span>
        </div>
    `).join('');
}

function loadSaved() {
    apiFetch('/saved')
        .then(data => {
            renderDashboardList('saved', data, 'No saved services yet. Go save some!');
        })
        .catch(() => {
            document.getElementById('saved').innerHTML = '<p class="empty-msg" style="color:red">Error loading saved services.</p>';
        });
}

function loadHired() {
    apiFetch('/hired')
        .then(data => {
            renderDashboardList('hired', data, 'No hired services yet. Go hire someone!');
        })
        .catch(() => {
            document.getElementById('hired').innerHTML = '<p class="empty-msg" style="color:red">Error loading hired services.</p>';
        });
}
loadSaved();
loadHired();