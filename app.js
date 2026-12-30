const toggleButtons = document.querySelectorAll('.toggle button');
const prices = document.querySelectorAll('.price');
const units = document.querySelectorAll('.unit');
const status = document.getElementById('status');

// Show monthly or yearly prices. The numbers live in the HTML data attributes.
function setPeriod(period) {
  prices.forEach((price) => {
    price.textContent = price.dataset[period];
  });

  units.forEach((unit) => {
    unit.textContent = period === 'yearly' ? 'per year' : 'per month';
  });

  toggleButtons.forEach((button) => {
    const selected = button.dataset.period === period;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', selected);
  });

  status.textContent = '';
}

toggleButtons.forEach((button) => {
  button.addEventListener('click', () => setPeriod(button.dataset.period));
});

// Call-to-action buttons: this is a demo, so only show a message
document.querySelectorAll('.cta').forEach((button) => {
  button.addEventListener('click', () => {
    status.textContent = 'You picked ' + button.dataset.plan + '. This is a demo, so nothing is charged.';
  });
});

setPeriod('monthly');
