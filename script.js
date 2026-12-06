// ==================== GAME DATA ====================
const GAMES_DATA = {
  'flood-escape': {
    id: 'flood-escape',
    title: 'Flood Escape — Jet Ski River Rush',
    genre: 'Turbo Jet Ski Arcade / Endless Runner',
    badgeClass: 'badge-cyan',
    image: 'assets/flood-escape-banner.jpg',
    rating: 'v1.0.3',
    players: 'Single Player (Endless Rush)',
    platforms: 'Android',
    downloadUrl: 'https://play.google.com/store/apps/details?id=com.suraass.floodescape&pcampaignid=web_share',
    privacyUrl: 'flood-escape-privacy-policy.html',
    description:
      'Flood Escape is a high-octane turbo jet ski arcade runner built with Flutter & HTML5 Canvas. Pilot your Neon Pulse jet ski through stormy canyon rapids, dodge river obstacles, and outrun a massive surging flood wave.',
    features: [
      'High-speed Turbo Jet Ski River Rush & endless runner gameplay',
      'Surging flood wave pursuit through stormy rocky canyon rapids',
      'Built with HTML5 Canvas engine & Flutter mobile wrapper (v1.0.3)',
      'Responsive touch & arcade controls for Android devices'
    ]
  },
  'ludo-empire': {
    id: 'ludo-empire',
    title: 'Ludo Empire',
    genre: '3D Board & Strategy',
    badgeClass: 'badge-gold',
    image: 'assets/ludo-empire.jpg',
    rating: 'v1.0.0',
    players: '2 – 4 Players (AI & Pass & Play)',
    platforms: 'Android',
    description:
      'A modern, high-fidelity Ludo game built with a Unity-style Three.js 3D WebGL engine, procedural Web Audio synthesizer, authentic international Ludo rules, tactical AI bots, and local Pass & Play multiplayer.',
    features: [
      '3D procedural 15×15 board with golden star sanctuaries & tumbling 3D physics dice',
      '4 custom token skins: Royal Crown, Cyber Gem, Armored Knight & Neon Pulse',
      'Tactical AI Autoplayer (Casual, Smart, Master) & 2–4 player Pass & Play',
      '3D Isometric & 2D Top-Down camera modes with 100% offline Web Audio SFX'
    ]
  }
};

// ==================== TAB NAVIGATION ====================
const navTabs = document.querySelectorAll('.nav-tab');
const tabPanels = document.querySelectorAll('.tab-panel');
const navLinks = document.getElementById('navLinks');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');

function switchTab(tabName) {
  navTabs.forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.tab === tabName);
  });

  tabPanels.forEach((panel) => {
    panel.classList.toggle('active', panel.id === `tab-${tabName}`);
  });

  navLinks.classList.remove('open');
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navTabs.forEach((tab) => {
  if (tab.dataset.tab) {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  }
});

document.querySelectorAll('[data-tab-jump]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tabJump));
});

document.querySelector('[data-tab-link="home"]')?.addEventListener('click', (e) => {
  e.preventDefault();
  switchTab('home');
});

document.getElementById('navSearchBtn')?.addEventListener('click', () => {
  const searchInput = document.getElementById('gameSearchInput');
  if (searchInput && !document.getElementById('tab-games')) {
    searchInput.focus();
  } else {
    window.location.href = 'games.html#search';
  }
});

if (window.location.hash === '#search') {
  setTimeout(() => {
    document.getElementById('gameSearchInput')?.focus();
  }, 150);
}

mobileMenuBtn?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

// ==================== HERO CAROUSEL ====================
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('#heroDots .dot');
let currentSlide = 0;
let carouselTimer = null;

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
}

function startCarousel() {
  stopCarousel();
  carouselTimer = setInterval(() => goToSlide(currentSlide + 1), 6500);
}

function stopCarousel() {
  if (carouselTimer) clearInterval(carouselTimer);
}

document.getElementById('heroPrev')?.addEventListener('click', () => {
  goToSlide(currentSlide - 1);
  startCarousel();
});

document.getElementById('heroNext')?.addEventListener('click', () => {
  goToSlide(currentSlide + 1);
  startCarousel();
});

dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    goToSlide(Number(dot.dataset.slideTo));
    startCarousel();
  });
});

if (slides.length > 0) {
  const heroCarousel = document.getElementById('heroCarousel');
  heroCarousel?.addEventListener('mouseenter', stopCarousel);
  heroCarousel?.addEventListener('mouseleave', startCarousel);
  startCarousel();
}

// ==================== GAMES TAB FILTER & SEARCH ====================
const filterPills = document.querySelectorAll('.filter-pill');
const gameSearchInput = document.getElementById('gameSearchInput');
const catalogCards = document.querySelectorAll('#gamesCatalogGrid .catalog-card');
const gamesEmptyState = document.getElementById('gamesEmptyState');
let activeCategory = 'all';

function applyCatalogFilters() {
  const query = (gameSearchInput?.value || '').trim().toLowerCase();
  let visibleCount = 0;

  catalogCards.forEach((card) => {
    const matchesCat = activeCategory === 'all' || card.dataset.category === activeCategory;
    const matchesQuery = !query || card.dataset.title.includes(query);
    const show = matchesCat && matchesQuery;
    card.classList.toggle('hidden', !show);
    if (show) visibleCount++;
  });

  gamesEmptyState?.classList.toggle('hidden', visibleCount > 0);
}

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    filterPills.forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    activeCategory = pill.dataset.filter;
    applyCatalogFilters();
  });
});

gameSearchInput?.addEventListener('input', applyCatalogFilters);

document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
  activeCategory = 'all';
  if (gameSearchInput) gameSearchInput.value = '';
  filterPills.forEach((p) => p.classList.toggle('active', p.dataset.filter === 'all'));
  applyCatalogFilters();
});

// ==================== GAME DETAILS MODAL ====================
const gameModal = document.getElementById('gameModal');
const modalHero = document.getElementById('modalHero');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalSpecs = document.getElementById('modalSpecs');
const modalFeatureList = document.getElementById('modalFeatureList');
const modalDownloadBtn = document.getElementById('modalDownloadBtn');
const modalPrivacyBtn = document.getElementById('modalPrivacyBtn');

window.openGameModal = function (gameId) {
  const game = GAMES_DATA[gameId];
  if (!game) return;

  modalHero.style.backgroundImage = `url('${game.image}')`;
  modalBadge.className = `badge ${game.badgeClass}`;
  modalBadge.textContent = game.genre;
  modalTitle.textContent = game.title;
  modalDesc.textContent = game.description;

  modalSpecs.innerHTML = `
    <div class="spec-item"><span class="spec-label">Version</span><span class="spec-value">${game.rating}</span></div>
    <div class="spec-item"><span class="spec-label">Players</span><span class="spec-value">${game.players}</span></div>
    <div class="spec-item"><span class="spec-label">Platforms</span><span class="spec-value">${game.platforms}</span></div>
  `;

  modalFeatureList.innerHTML = game.features.map((f) => `<li>${f}</li>`).join('');
  if (modalDownloadBtn) {
    modalDownloadBtn.className = `btn btn-lg ${gameId === 'ludo-empire' ? 'btn-gold' : 'btn-primary'}`;
    if (game.downloadUrl) {
      modalDownloadBtn.href = game.downloadUrl;
      modalDownloadBtn.target = '_blank';
      modalDownloadBtn.rel = 'noopener noreferrer';
    } else {
      modalDownloadBtn.removeAttribute('href');
      modalDownloadBtn.removeAttribute('target');
      modalDownloadBtn.removeAttribute('rel');
    }
  }
  if (modalPrivacyBtn) {
    if (game.privacyUrl) {
      modalPrivacyBtn.href = game.privacyUrl;
      modalPrivacyBtn.classList.remove('hidden');
    } else {
      modalPrivacyBtn.removeAttribute('href');
      modalPrivacyBtn.classList.add('hidden');
    }
  }

  gameModal.classList.remove('hidden');
};

function closeGameModal() {
  gameModal.classList.add('hidden');
}

document.getElementById('closeGameModal')?.addEventListener('click', closeGameModal);
document.getElementById('modalCloseBtn')?.addEventListener('click', closeGameModal);
gameModal?.addEventListener('click', (e) => {
  if (e.target === gameModal) closeGameModal();
});

// ==================== NEWSLETTER ====================
document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('newsletterMsg')?.classList.remove('hidden');
  e.target.reset();
});
