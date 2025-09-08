const cartItems = [];
const orderList = document.getElementById('orderList');
const deliveryAddressInput = document.getElementById('deliveryAddress');
const orderTypeRadios = document.querySelectorAll('input[name="orderType"]');

// Toggle delivery input visibility
orderTypeRadios.forEach(radio => {
  radio.addEventListener('change', () => {
    if (radio.value === 'delivery') {
      deliveryAddressInput.style.display = 'block';
      deliveryAddressInput.required = true;
    } else {
      deliveryAddressInput.style.display = 'none';
      deliveryAddressInput.required = false;
    }
  });
});

// Add to cart with quantity
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.card');
    const itemName = btn.dataset.item;
    const qtyInput = card.querySelector('.item-qty');

    const qty = qtyInput ? parseInt(qtyInput.value) || 1 : 1;

    const existing = cartItems.find(i => i.name === itemName);
    if (existing) {
      existing.qty += qty;
    } else {
      cartItems.push({ name: itemName, qty: qty });
    }

    renderOrderList();
  });
});

// Render cart items
function renderOrderList() {
  orderList.innerHTML = '';
  cartItems.forEach((item, index) => {
    const li = document.createElement('li');
    li.textContent = `${item.name} x${item.qty}`;

    const removeBtn = document.createElement('button');
    removeBtn.textContent = '×';
    removeBtn.className = 'remove-btn';
    removeBtn.onclick = () => {
      cartItems.splice(index, 1);
      renderOrderList();
    };

    li.appendChild(removeBtn);
    orderList.appendChild(li);
  });
}

// Send WhatsApp order (English)
function sendWhatsApp(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const extraNotes = document.getElementById('extraNotes').value.trim();
  const orderType = document.querySelector('input[name="orderType"]:checked').value;

  let address = "Largo Carvilla 13";
  if (orderType === 'delivery') {
    address = deliveryAddressInput.value.trim();
    if (!address) return alert('Please enter your delivery address!');
  }

  if (!name || cartItems.length === 0) return alert('Please add at least one item and your name!');

  const itemsText = cartItems.map(i => `${i.name} x${i.qty}`).join(', ');

  let message = `Order from ${name}\nAddress: ${address}\nItems: ${itemsText}`;
  if (extraNotes) message += `\nExtra Notes: ${extraNotes}`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappNumber = '41768163440';
  window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
}

// Button to switch to French
const langBtn = document.getElementById('langBtn');
if (langBtn) {
  langBtn.addEventListener('click', () => {
    window.location.href = 'french.html'; // French page
  });
}