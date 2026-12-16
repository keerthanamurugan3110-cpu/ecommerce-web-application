document.addEventListener('DOMContentLoaded', async () => {
  const user = getUser();
  if (!getToken() || user?.role !== 'admin') { location.href = 'login.html'; return; }
  const form = document.getElementById('product-form');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      await api('/products', { method: 'POST', body: JSON.stringify({
        name: form.name.value, description: form.description.value,
        price: Number(form.price.value), image_url: form.image_url.value, stock: Number(form.stock.value)
      })});
      showMessage('admin-message', 'Product added successfully.');
      form.reset(); loadAdminProducts();
    } catch (err) { showMessage('admin-message', err.message, true); }
  });
  loadAdminProducts();
  loadAdminOrders();
});
async function loadAdminProducts() {
  const { products } = await api('/products');
  document.getElementById('admin-products').innerHTML = products.map(p =>
    `<div class="admin-row"><span>${escapeHTML(p.name)} — ${money(p.price)} (${p.stock} stock)</span><button class="danger" onclick="deleteProduct(${p.id})">Delete</button></div>`
  ).join('');
}
async function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;
  try { await api(`/products/${id}`, { method: 'DELETE' }); loadAdminProducts(); }
  catch(e) { alert(e.message); }
}
async function loadAdminOrders() {
  try {
    const { orders } = await api('/orders');
    document.getElementById('admin-orders').innerHTML = orders.map(o =>
      `<div class="admin-row"><span>Order #${o.id} · ${escapeHTML(o.customer)} · ${money(o.total_amount)} · ${o.status}</span>
      <select onchange="updateStatus(${o.id}, this.value)">
        ${['Pending','Processing','Shipped','Delivered','Cancelled'].map(s => `<option ${s===o.status?'selected':''}>${s}</option>`).join('')}
      </select></div>`
    ).join('');
  } catch(e) { document.getElementById('admin-orders').textContent = e.message; }
}
async function updateStatus(id, status) {
  try { await api(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }); alert('Order status updated.'); }
  catch(e) { alert(e.message); }
}
