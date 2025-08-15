// ——— Utilities
const $ = (q, c = document) => c.querySelector(q);
const $$ = (q, c = document) => Array.from(c.querySelectorAll(q));

document.addEventListener('DOMContentLoaded', () => {
  // Year
  $('#year').textContent = new Date().getFullYear();

  // Mobile nav
  const toggle = $('.nav-toggle');
  const links = $('.nav-links');
  toggle?.addEventListener('click', () => links.classList.toggle('is-open'));

  // Intersection reveals
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.transform = 'translateY(0)';
        e.target.style.opacity = '1';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  $$('.card').forEach(card => {
    card.style.transform = 'translateY(12px)';
    card.style.opacity = '.001';
    card.style.transition = 'transform .5s cubic-bezier(.2,.8,.2,1), opacity .5s ease';
    io.observe(card);
  });

  // Filtering
  const chips = $$('.chip');
  const cards = $$('.card');
  let activeFilter = 'all';

  function applyFilters() {
    const term = $('#search').value.toLowerCase().trim();
    cards.forEach(card => {
      const cat = card.dataset.category;
      const text = (card.dataset.tags + ' ' + card.textContent).toLowerCase();
      const categoryOk = activeFilter === 'all' || cat === activeFilter;
      const searchOk = !term || text.includes(term);
      const show = categoryOk && searchOk;
      card.style.display = show ? '' : 'none';
    });
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      activeFilter = chip.dataset.filter;
      applyFilters();
    });
  });

  $('#search').addEventListener('input', applyFilters);

  // Lightbox player
  const lightbox = $('.lightbox');
  const frame = $('.lightbox-frame');
  const closeBtn = $('.lightbox-close');

  function openLightbox(src) {
    frame.src = src;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    frame.src = '';
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });

  $$('.card .play').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.currentTarget.closest('.card');
      const src = card.dataset.video;
      openLightbox(src);
    });
  });

  // Accessible: make figure clickable with Enter
  $$('.card figure').forEach(fig => {
    fig.tabIndex = 0;
    fig.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const card = e.currentTarget.closest('.card');
        openLightbox(card.dataset.video);
      }
    });
  });
});
