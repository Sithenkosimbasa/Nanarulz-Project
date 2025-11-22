/* main.js
 - Handles nav toggle, package billing toggle, and subscription modal.
 - IMPORTANT: the following client-side flow only demonstrates UX.
 - For real payments: create server endpoints to:
    * generate payment invoices (crypto) via a provider (Coinbase Commerce, BitPay, CoinGate) OR Luno merchant API
    * verify payments via webhook before activating membership
    * handle EFT (bank) confirmations with secure reference numbers
*/

document.addEventListener('DOMContentLoaded', () => {
  // footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // nav toggle (mobile)
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('primary-nav');
  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.style.display = expanded ? '' : 'flex';
  });

  // billing toggle (monthly/yearly)
  const billingRadios = document.querySelectorAll('input[name="billing"]');
  const packageCards = document.querySelectorAll('.package');

  function updatePrices() {
    const billing = document.querySelector('input[name="billing"]:checked')?.value || 'monthly';
    packageCards.forEach(card => {
      const monthly = Number(card.dataset.monthly);
      const yearly = Number(card.dataset.yearly);
      const amountEl = card.querySelector('.amount');
      if (billing === 'monthly') {
        amountEl.textContent = `R${monthly}`;
        card.querySelector('.pkg-price small').textContent = '/month';
      } else {
        amountEl.textContent = `R${yearly}`;
        card.querySelector('.pkg-price small').textContent = '/year';
      }
    });
  }
  billingRadios.forEach(r => r.addEventListener('change', updatePrices));
  updatePrices();

  // Modal logic
  const subscribeButtons = document.querySelectorAll('.subscribe-btn');
  const modal = document.getElementById('payment-modal');
  const modalCloseButtons = modal.querySelectorAll('.modal-close');
  const selectedPackageEl = document.getElementById('selected-package');
  const paymentInstructionsEl = document.getElementById('payment-instructions');
  const modalTitle = document.getElementById('modal-title');
  let currentPackage = null;
  let currentAmount = null;
  let currentBilling = 'monthly';

  subscribeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.currentTarget.closest('.package');
      currentPackage = card.querySelector('.pkg-top h3').textContent.trim();
      currentBilling = document.querySelector('input[name="billing"]:checked')?.value || 'monthly';
      currentAmount = currentBilling === 'monthly' ? card.dataset.monthly : card.dataset.yearly;
      selectedPackageEl.textContent = `${currentPackage} — R${currentAmount} (${currentBilling})`;
      modalTitle.textContent = `Subscribe — ${currentPackage}`;
      showModal();
      renderPaymentInstructions('crypto'); // default method
    });
  });

  document.querySelectorAll('input[name="pm"]').forEach(pm => {
    pm.addEventListener('change', (e) => {
      renderPaymentInstructions(e.target.value);
    });
  });

  function showModal(){
    modal.setAttribute('aria-hidden', 'false');
    // focus first input
    setTimeout(()=> document.getElementById('subscriber-name').focus(), 120);
  }
  function hideModal(){
    modal.setAttribute('aria-hidden', 'true');
    document.getElementById('subscribe-form').reset();
    paymentInstructionsEl.innerHTML = '';
  }
  modalCloseButtons.forEach(b => b.addEventListener('click', hideModal));
  modal.addEventListener('click', (ev) => {
    if (ev.target === modal) hideModal();
  });

  // Render payment instructions (demo)
  function renderPaymentInstructions(method) {
    // IMPORTANT: Replace addresses and bank details with your real merchant info.
    if (method === 'crypto') {
      paymentInstructionsEl.innerHTML = `
        <strong>Pay with crypto</strong>
        <p>Send exactly <strong>R${currentAmount}</strong> worth (or choose fixed coin amount shown) to one of our deposit addresses below. After sending, copy TX ID and paste it into the "Notes" field when you confirm so we can verify.</p>
        <ul>
          <li>BTC: <code>1NanoBarberBTCExampleAddress123456</code></li>
          <li>ETH: <code>0xNanoBarberEthExampleAddress123456</code></li>
          <li>USDT (TRC20): <code>TgNanoBarberTRC20ExampleAddr</code></li>
        </ul>
        <p><em>Best practice:</em> use a server invoice provider (Coinbase Commerce / CoinGate / BitPay) to create a real invoice and verify the payment via webhook. Do not rely on client-side confirmation alone.</p>
      `;
    } else if (method === 'eft') {
      paymentInstructionsEl.innerHTML = `
        <strong>EFT / Bank Transfer</strong>
        <p>Make payment to the account below. Use the reference <strong>NAN-${Date.now().toString().slice(-6)}</strong> and copy the reference into the confirmation form.</p>
        <ul>
          <li>Bank: Example Bank</li>
          <li>Account name: Nanarulz</li>
          <li>Account number: <code>1234567890</code></li>
          <li>Branch code: <code>000000</code></li>
        </ul>
        <p>After payment, upload proof (or email it) and wait for manual verification (or implement bank webhook/third-party service to auto-verify).</p>
      `;
    } else if (method === 'luno') {
      paymentInstructionsEl.innerHTML = `
        <strong>Luno</strong>
        <p>Open your Luno app or web account and send the amount to our Luno merchant wallet. <br><em>Note:</em> Luno offers merchant integrations — integrate server-side to create invoices and callbacks.</p>
        <ul>
          <li>Luno username/merchant ID: <code>nanarulz-merchant-EXAMPLE</code></li>
          <li>Contact Luno merchant support to get real merchant endpoints and keys.</li>
        </ul>
      `;
    }
  }

  // Submit subscription form (client-side demo)
  const subscribeForm = document.getElementById('subscribe-form');
  subscribeForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const form = new FormData(subscribeForm);
    const pm = form.get('pm') || document.querySelector('input[name="pm"]:checked').value;
    const payload = {
      name: form.get('name'),
      email: form.get('email'),
      phone: form.get('phone'),
      package: currentPackage,
      billing: currentBilling,
      amount: currentAmount,
      paymentMethod: pm,
      timestamp: new Date().toISOString()
    };

    // Demo behaviour:
    // - In production you would POST payload to your server: /api/subscribe
    // - Server should create a payment invoice with the chosen provider and return an invoice id or redirect url
    console.log('SUBSCRIBE DEMO PAYLOAD', payload);
    alert('Thank you! A payment instruction has been shown. Follow the instructions to complete payment. (Demo only)');

    // For demo we'll open a "thank you" flow and keep modal open for manual verification
    paymentInstructionsEl.insertAdjacentHTML('beforeend', `<p style="margin-top:.6rem;color:lightgreen">Received request — check your inbox for confirmation email (demo).</p>`);
  });

  // accessibility: trap focus inside modal when open (simple)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') hideModal();
  });
});
document.getElementById("year").textContent = new Date().getFullYear();

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
// Example: intercept Book Now clicks to show a modal (demo)
document.addEventListener('click', function(e){
  const btn = e.target.closest('.btn.btn-accent');
  if(!btn) return;
  // if you keep booking.html navigation, this will not run — remove 'return' to enable modal demo:
  // e.preventDefault();
  // showBookingModal(); // implement your modal function
});

