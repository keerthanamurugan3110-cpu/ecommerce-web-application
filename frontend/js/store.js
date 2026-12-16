function getCart() { return JSON.parse(localStorage.getItem('cart') || '[]'); }
function saveCart(cart) { localStorage.setItem('cart', JSON.stringify(cart)); updateCartCount(); }
function updateCartCount() {
  const el = document.getElementById('cart-count');
  if (el) el.textContent = getCart().reduce((sum, item) => sum + item.quantity, 0);
}
async function loadProducts() {
  const grid = document.getElementById('product-grid');
  try {
    const { products } = await api('/products');
    grid.innerHTML = products.map(p => `
      <article class="product-card">
        <img src="${escapeHTML(p.image_url || '')}" alt="${escapeHTML(p.name)}" onerror="this.src='https://placehold.co/600x400?text=Product'">
        <div class="product-info"><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.description || '')}</p>
        <strong>${money(p.price)}</strong><small>${p.stock} in stock</small>
        <button ${p.stock < 1 ? 'disabled' : ''} onclick="addToCart(${p.id}, '${escapeJS(p.name)}', ${Number(p.price)}, '${escapeJS(p.image_url || '')}', ${p.stock})">${p.stock < 1 ? 'Out of stock' : 'Add to cart'}</button></div>
      </article>`).join('');
    if (!products.length) grid.innerHTML = '<p>No products available.</p>';
  } catch (e) { grid.innerHTML = `<p class="message error">${escapeHTML(e.message)}. Check that the backend is running.</p>`; }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function escapeJS(value) { return String(value).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, ' '); }
function addToCart(id, name, price, image, stock) {
  const cart = getCart(), existing = cart.find(x => x.product_id === id);
  if (existing) {
    if (existing.quantity >= stock) return alert('Maximum available stock reached.');
    existing.quantity++;
  } else cart.push({ product_id: id, name, price, image, stock, quantity: 1 });
  saveCart(cart); alert('Product added to cart.');
}
function renderCart() {
  const target = document.getElementById('cart-items');
  if (!target) return;
  const cart = getCart();
  if (!cart.length) { target.innerHTML = '<p>Your cart is empty. <a href="index.html">Shop now</a>.</p>'; document.getElementById('cart-total').textContent = money(0); return; }
  target.innerHTML = cart.map((p, i) => `<div class="cart-row">
    <img src="${escapeHTML(p.image)}" alt=""><div class="cart-detail"><h3>${escapeHTML(p.name)}</h3><p>${money(p.price)} each</p>
    <label>Qty <input type="number" min="1" max="${p.stock}" value="${p.quantity}" onchange="changeQty(${i}, this.value)"></label></div>
    <strong>${money(p.price * p.quantity)}</strong><button class="danger" onclick="removeItem(${i})">Remove</button></div>`).join('');
  document.getElementById('cart-total').textContent = money(cart.reduce((s,p) => s + p.price*p.quantity, 0));
}
function changeQty(index, value) {
  const cart = getCart(), n = Number(value);
  if (!Number.isInteger(n) || n < 1 || n > cart[index].stock) return alert('Enter a valid quantity.');
  cart[index].quantity = n; saveCart(cart); renderCart();
}
function removeItem(index) { const cart = getCart(); cart.splice(index, 1); saveCart(cart); renderCart(); }
document.addEventListener('DOMContentLoaded', updateCartCount);
