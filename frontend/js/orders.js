document.addEventListener('DOMContentLoaded', async () => {
  requireLogin();
  const target = document.getElementById('orders-list');
  try {
    const { orders } = await api('/orders/my-orders');
    target.innerHTML = orders.length ? orders.map(o => `<article class="order-card">
      <div><strong>Order #${o.id}</strong><span class="status">${o.status}</span></div>
      <p>${o.items || ''}</p><p>Total: <strong>${money(o.total_amount)}</strong></p>
      <small>${new Date(o.created_at).toLocaleString()}</small>
    </article>`).join('') : '<p>You have not placed any orders yet.</p>';
  } catch (e) { target.textContent = e.message; }
});
