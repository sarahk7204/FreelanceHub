const container = document.getElementById('services');
const modalOverlay = document.getElementById('modalOverlay');
const modalBox = document.getElementById('modalBox');
const dropSaved = document.getElementById("dropSaved");
const dropHired = document.getElementById("dropHired");

let data = [];

function showToast(message, type = 'success') {
    // remove any existing toast first
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${type === 'success' ? '✅' : '❌'}</span> ${message}`;
    document.body.appendChild(toast);

    // auto remove after 3 seconds
    setTimeout(() => toast.remove(), 3000);
}

function loadServices() {
    apiFetch('/services')
        .then(d => {
            data = d;
            render(d);
        })
        .catch(err => {
            container.innerHTML = `<p style="color:red">Could not load services. Make sure the server is running!</p>`;
        });
}

function render(list) {
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = `<p class="empty-msg">No services found.</p>`;
        return;
    }

    list.forEach(s => {
        const div = document.createElement('div');
        div.className = 'card';
        div.setAttribute("draggable", true);

        div.innerHTML = `
            <span class="card-category">${s.category}</span>
            <h3>${s.title}</h3>
            <p class="card-seller">by ${s.seller}</p>
            <div class="card-meta">
                <span class="card-price">$${s.price}</span>
                <span class="card-rating">⭐ ${s.rating}</span>
            </div>
            <div class="card-actions">
                <button class="btn btn-view" onclick="openModal(${s.id})">View</button>
                <button class="btn btn-save" onclick="saveService(${s.id})">Save</button>
                <button class="btn btn-hire" onclick="hireService(${s.id})">Hire</button>
            </div>
        `;

        div.addEventListener("dragstart", (e) => {
            e.dataTransfer.setData("id", s.id);
        });

        container.appendChild(div);
    });
}

function openModal(id) {
    const s = data.find(x => x.id === id);
    if (!s) return;

    modalBox.innerHTML = `
        <button class="modal-close" onclick="closeModal()">✕</button>
        <span class="modal-category">${s.category}</span>
        <h2 class="modal-title">${s.title}</h2>
        <p class="modal-seller">by ${s.seller}</p>
        <p class="modal-desc">${s.description}</p>
        <div class="modal-info">
            <div class="modal-info-item">
                <div class="label">Price</div>
                <div class="value">$${s.price}</div>
            </div>
            <div class="modal-info-item">
                <div class="label">Rating</div>
                <div class="value">⭐ ${s.rating}</div>
            </div>
            <div class="modal-info-item">
                <div class="label">Delivery</div>
                <div class="value">${s.delivery}</div>
            </div>
        </div>
        <div class="modal-actions">
            <button class="btn btn-save" onclick="saveService(${s.id})">💾 Save</button>
            <button class="btn btn-hire" onclick="hireService(${s.id})">✅ Hire</button>
            <button class="btn btn-view" onclick="closeModal()">Close</button>
        </div>
    `;

    modalOverlay.classList.add('show');
}

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

function closeModal() {
    modalOverlay.classList.remove('show');
}

function saveService(id) {
    const s = data.find(x => x.id === id);
    if (!s) return;

    apiFetch('/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(s)
    })
    .then(res => showToast(res.message || "Saved!"))
    .catch(() => showToast("Failed to save!", 'error'));
}

function hireService(id) {
    const s = data.find(x => x.id === id);
    if (!s) return;

    apiFetch('/hire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(s)
    })
    .then(res => showToast(res.message || "Hired!"))
    .catch(() => showToast("Failed to hire!", 'error'));
}

document.getElementById('search').addEventListener('input', e => {
    const value = e.target.value.toLowerCase();
    render(data.filter(s => s.title.toLowerCase().includes(value)));
});

document.getElementById('filter').addEventListener('change', e => {
    const val = e.target.value;
    render(val ? data.filter(s => s.category === val) : data);
});

document.getElementById('sort').addEventListener('change', e => {
    const val = e.target.value;
    let sorted = [...data];

    if (val === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (val === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (val === 'rating') sorted.sort((a, b) => b.rating - a.rating);

    render(sorted);
});

[dropSaved, dropHired].forEach(box => {
    box.addEventListener("dragover", e => {
        e.preventDefault(); // needed to allow dropping
        box.classList.add("dragover"); // visual feedback
    });

    box.addEventListener("dragleave", () => {
        box.classList.remove("dragover");
    });
});

dropSaved.addEventListener("drop", e => {
    e.preventDefault();
    dropSaved.classList.remove("dragover");
    const id = parseInt(e.dataTransfer.getData("id"));
    saveService(id);
});

dropHired.addEventListener("drop", e => {
    e.preventDefault();
    dropHired.classList.remove("dragover");
    const id = parseInt(e.dataTransfer.getData("id"));
    hireService(id);
});

loadServices();