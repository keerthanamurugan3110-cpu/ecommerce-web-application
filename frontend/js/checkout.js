document.addEventListener('DOMContentLoaded', () => {
  requireLogin();
  const cart = getCart();
  const summary = document.getElementById('checkout-summary');
  if (!cart.length) { summary.textContent = 'Your cart is empty.'; return; }
  summary.textContent = `Items: ${cart.reduce((s,p)=>s+p.quantity,0)} | Total: ${money(cart.reduce((s,p)=>s+p.price*p.quantity,0))}`;
  document.getElementById('checkout-form').addEventListener('submit', async e => {
    e.preventDefault();
    try {
      const data = await api('/orders', { method: 'POST', body: JSON.stringify({
        items: cart.map(p => ({ product_id: p.product_id, quantity: p.quantity })),
        shipping_address: e.target.address.value, phone: e.target.phone.value
      })});
      localStorage.removeItem('cart');
      showMessage('checkout-message', `${data.message} Order ID: ${data.order_id}`);
      e.target.reset();
      document.getElementById('checkout-summary').textContent = 'Order placed successfully.';
    } catch (err) { showMessage('checkout-message', err.message, true); }
  });
});
