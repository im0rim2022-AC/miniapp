// State management
let inventory = [];
const LOW_STOCK_THRESHOLD = 3;

// DOM Elements
const itemForm = document.getElementById('item-form');
const itemNameInput = document.getElementById('itemName');
const itemLocationInput = document.getElementById('itemLocation');
const itemQuantityInput = document.getElementById('itemQuantity');
const inventoryList = document.getElementById('inventory-list');

// Initialize
function init() {
    renderList();
    itemForm.addEventListener('submit', handleAddItem);
}

// Add Item
function handleAddItem(e) {
    e.preventDefault();

    const name = itemNameInput.value.trim();
    const location = itemLocationInput.value.trim();
    const quantity = parseInt(itemQuantityInput.value, 10);

    if (!name || !location || isNaN(quantity) || quantity < 1) {
        alert('올바른 값을 입력해주세요.');
        return;
    }

    const newItem = {
        id: Date.now().toString(),
        name,
        location,
        quantity
    };

    inventory.push(newItem);
    
    // Reset form
    itemNameInput.value = '';
    itemLocationInput.value = '';
    itemQuantityInput.value = '1';
    itemNameInput.focus();

    renderList();
}

// Update Quantity
function updateQuantity(id, change) {
    const itemIndex = inventory.findIndex(item => item.id === id);
    if (itemIndex > -1) {
        const newQuantity = inventory[itemIndex].quantity + change;
        if (newQuantity >= 0) {
            inventory[itemIndex].quantity = newQuantity;
            renderList();
        }
    }
}

// Render the List
function renderList() {
    inventoryList.innerHTML = '';

    if (inventory.length === 0) {
        inventoryList.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19,19H5V8H19M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M11.5,15.5L9,13L10.41,11.59L11.5,12.67L14.59,9.58L16,11L11.5,15.5Z"/>
                </svg>
                <p>등록된 물품이 없습니다.</p>
            </div>
        `;
        return;
    }

    inventory.forEach(item => {
        // Create Card Container
        const card = document.createElement('div');
        card.className = 'card';

        // Conditional Rendering for Alert
        let alertHtml = '';
        if (item.quantity <= LOW_STOCK_THRESHOLD) {
            alertHtml = `<div class="alert-msg">🚨 재고 부족! 발주 필요</div>`;
        }

        // Inner HTML of the card
        card.innerHTML = `
            <div class="card-header">
                <div class="card-title">${item.name}</div>
                <div class="card-location">${item.location}</div>
            </div>
            
            <div class="card-body">
                <span style="font-size: 14px; color: var(--text-muted);">현재 수량:</span>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)" ${item.quantity === 0 ? 'disabled' : ''}>-</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                </div>
            </div>
            
            <div class="card-footer">
                ${alertHtml}
            </div>
        `;

        inventoryList.appendChild(card);
    });
}

// Expose updateQuantity to global scope for inline onclick handlers
window.updateQuantity = updateQuantity;

// Start app
init();
