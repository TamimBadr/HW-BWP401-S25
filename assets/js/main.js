/* ---- Featured-events slider (index.html) ---- */
const track = document.querySelector('.slider-track');
const prevBtn = document.querySelector('.slider-prev');
const nextBtn = document.querySelector('.slider-next');
const dots = document.querySelectorAll('.dot');
if (track) {
  let cur = 0;
  const total = document.querySelectorAll('.slide').length;
  function goTo(n) {
    cur = (n + total) % total;
    track.style.transform = `translateX(-${cur * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === cur));
  }
  prevBtn && prevBtn.addEventListener('click', () => goTo(cur - 1));
  nextBtn && nextBtn.addEventListener('click', () => goTo(cur + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
  /* auto-play every 4 s */
  setInterval(() => goTo(cur + 1), 4000);
  goTo(0);
}

/* ---- Category filter (index.html & events.html) ---- */
function initCategoryFilter() {
  const btns = document.querySelectorAll('.cat-btn');
  const cards = document.querySelectorAll('.filterable-card');
  if (!btns.length || !cards.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.tagName === 'A') return; // Let links work normally
      btns.forEach(b => b.classList.remove('active-cat'));
      btn.classList.add('active-cat');
      const cat = btn.dataset.cat;
      cards.forEach(c => {
        c.style.display = (cat === 'all' || c.dataset.cat === cat) ? '' : 'none';
      });
    });
  });
}
initCategoryFilter();

/* ---- Search + date + location filter (events.html) ---- */
function initEventsFilter() {
  const search = document.getElementById('searchInput');
  const dateF = document.getElementById('dateFilter');
  const locF = document.getElementById('locFilter');
  const cards = document.querySelectorAll('.event-item');
  if (!search || !cards.length) return;

  function filter() {
    const q = search.value.toLowerCase();
    const d = dateF ? dateF.value : '';
    const loc = locF ? locF.value.toLowerCase() : '';
    cards.forEach(c => {
      const title = (c.dataset.title || '').toLowerCase();
      const date = (c.dataset.date || '');
      const place = (c.dataset.loc || '').toLowerCase();
      const cat = (c.dataset.cat || '').toLowerCase();
      const match =
        (!q || title.includes(q) || cat.includes(q)) &&
        (!d || date === d) &&
        (!loc || place.includes(loc));
      c.style.display = match ? '' : 'none';
    });
  }

  search.addEventListener('input', filter);
  dateF && dateF.addEventListener('change', filter);
  locF && locF.addEventListener('change', filter);
}
initEventsFilter();

/* ---- Contact form validation (contact.html) ---- */
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();
    let valid = true;

    const name = form.querySelector('#fname');
    const email = form.querySelector('#femail');
    const msg = form.querySelector('#fmessage');

    if (!name.value.trim()) {
      showError(name, 'Name is required.');
      valid = false;
    }
    if (!email.value.trim()) {
      showError(email, 'Email is required.');
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      showError(email, 'Please enter a valid email address.');
      valid = false;
    }
    if (!msg.value.trim()) {
      showError(msg, 'Message is required.');
      valid = false;
    }

    const alertBox = document.getElementById('formAlert');
    if (valid) {
      alertBox.className = 'alert alert-success';
      alertBox.textContent = '✓ Your message was sent successfully! We\'ll get back to you soon.';
      alertBox.style.display = 'block';
      form.reset();
      setTimeout(() => { alertBox.style.display = 'none'; }, 5000);
    } else {
      alertBox.className = 'alert alert-danger';
      alertBox.textContent = '✗ Please fix the errors below before submitting.';
      alertBox.style.display = 'block';
    }
  });
  function showError(el, msg) {
    el.style.borderColor = '#dc3545';
    const span = document.createElement('span');
    span.className = 'field-error';
    span.textContent = msg;
    el.parentNode.insertBefore(span, el.nextSibling);
  }
  function clearErrors() {
    form.querySelectorAll('.field-error').forEach(s => s.remove());
    form.querySelectorAll('input, textarea').forEach(el => el.style.borderColor = '');
    document.getElementById('formAlert').style.display = 'none';
  }
}
