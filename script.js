document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Gallery Logic: sessionStorage ---
    // (Items stay saved only until the browser tab is closed)
  
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const plantName = btn.parentElement.querySelector('p').innerText;
        let cart = JSON.parse(sessionStorage.getItem('bloomValleyCart')) || [];
        cart.push(plantName);
        sessionStorage.setItem('bloomValleyCart', JSON.stringify(cart));
        alert(plantName + ' added to the cart.');
      });
    });
  
    const viewCartBtn = document.getElementById('view-cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const cartList = document.getElementById('cart-items-list');
    const closeModal = document.getElementById('close-modal');
  
    if (viewCartBtn) {
      viewCartBtn.addEventListener('click', () => {
        const cart = JSON.parse(sessionStorage.getItem('bloomValleyCart')) || [];
        cartList.innerHTML = ''; 
  
        if (cart.length === 0) {
          cartList.innerHTML = '<p>Your cart is empty.</p>';
        } else {
          const list = document.createElement('ul');
          cart.forEach((item) => {
            const li = document.createElement('li');
            li.innerText = item;
            list.appendChild(li);
          });
          cartList.appendChild(list);
        }
        cartModal.style.display = 'block';
      });
    }
  
    if (closeModal) {
      closeModal.addEventListener('click', () => {
        cartModal.style.display = 'none';
      });
    }
  
    const clearBtns = ['clear-cart-btn', 'process-order-btn'];
    clearBtns.forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => {
          sessionStorage.removeItem('bloomValleyCart');
          const msg = id === 'clear-cart-btn' ? 'Cart cleared.' : 'Thank you for your order.';
          alert(msg);
          if (cartModal && cartModal.style.display === 'block') {
            cartList.innerHTML = '<p>Your cart is empty.</p>';
          }
        });
      }
    });
  
    // --- 2. About Us/Contact Logic: localStorage ---
    // (Items stay saved permanently in the browser, satisfying Task 3.2)
   // Inside your contactForm event listener in script.js:
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevents page refresh so storage can update

    // Capture the current values from the IDs we just added to the HTML
    const customerName = document.getElementById('name').value;
    const customerEmail = document.getElementById('email').value;
    const customerMessage = document.getElementById('message').value;

    // Save them to localStorage
    localStorage.setItem('storedCustomerName', customerName);
    localStorage.setItem('storedCustomerEmail', customerEmail);
    localStorage.setItem('storedOrderDetails', customerMessage);

    alert('Thank you for your message.');
    contactForm.reset(); 
  });
}
  
    // --- 3. Footer/Subscribe Logic ---
    const subscribeBtn = document.getElementById('subscribe-btn');
    if (subscribeBtn) {
      subscribeBtn.addEventListener('click', () => {
        alert('Thank you for subscribing.');
      });