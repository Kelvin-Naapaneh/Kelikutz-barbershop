// 1. Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

// 2. Content filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.category === filter) ? 'block' : 'none';
    });
  });
});

// 3. Form validation
const form = document.getElementById('bookingForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const error = document.getElementById('formError');
    const success = document.getElementById('formSuccess');

    if (name.length < 3) {
      error.textContent = 'Please enter your full name.';
      return;
    }
    if (phone.length < 10) {
      error.textContent = 'Please enter a valid phone number.';
      return;
    }
    if (!service) {
      error.textContent = 'Please select a service.';
      return;
    }
    if (!date) {
      error.textContent = 'Please select a date.';
      return;
    }
    error.textContent = '';
    success.textContent = `Thanks ${name}! Your ${service} on ${date} is booked. We will confirm on ${phone}.`;
    form.reset();
  });
}