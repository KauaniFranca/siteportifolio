/* ============================
   Menu mobile (hamburger)
   ============================ */
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  mainNav.classList.toggle('open');
});

/* ============================
   Sistema de abas / redações
   - Ao clicar no número, a redação aparece completamente
   - Mantém apenas uma ativa
   ============================ */
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

function hideAllTabs() {
  tabButtons.forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-selected','false');
  });
  tabContents.forEach(c => c.classList.remove('active'));
}

// inicial: garante consistência
hideAllTabs();
if (tabButtons.length > 0 && tabContents.length > 0) {
  tabButtons[0].classList.add('active');
  tabButtons[0].setAttribute('aria-selected','true');
  tabContents[0].classList.add('active');
}

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const target = document.getElementById(targetId);
    if (!target) return;

    hideAllTabs();
    btn.classList.add('active');
    btn.setAttribute('aria-selected','true');

    target.classList.add('active');
    // rolar suave até a redação (útil em telas menores)
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ============================
   Galeria — lightbox simples
   ============================ */
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const src = item.getAttribute('data-src') || item.querySelector('img').src;
    lightboxImg.src = src;
    lightboxImg.alt = item.querySelector('img').alt || '';
    lightbox.style.display = 'grid';
    lightbox.setAttribute('aria-hidden','false');
  });
});

function closeLightbox() {
  lightbox.style.display = 'none';
  lightboxImg.src = '';
  lightbox.setAttribute('aria-hidden','true');
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.style.display === 'grid') closeLightbox();
});
