/* Curated 24-photo editorial collection (6 photos per category) */
const PHOTOS = [
  {
    src: 'images/nature-1.jpg',
    title: 'Dolomite Alpenglow',
    category: 'Nature',
    alt: 'Craggy Dolomites limestone peaks catching warm amber light above drifting morning fog'
  },
  {
    src: 'images/architecture-1.jpg',
    title: 'Solstice Pavilion',
    category: 'Architecture',
    alt: 'Minimal sunlit travertine and concrete pavilion casting crisp geometric courtyard shadows'
  },
  {
    src: 'images/people-1.jpg',
    title: 'Hands at the Wheel',
    category: 'People',
    alt: 'Black and white close-up of a potter throwing a clay vessel on a spinning studio wheel'
  },
  {
    src: 'images/travel-1.jpg',
    title: 'Yasaka at Dawn',
    category: 'Travel',
    alt: 'Quiet cobblestone street in Higashiyama leading toward Yasaka Pagoda lit by paper lanterns'
  },
  {
    src: 'images/nature-2.jpg',
    title: 'Namib Crescent',
    category: 'Nature',
    alt: 'Wind-sculpted terracotta desert dune ridge meeting deep cobalt shadow beneath clear sky'
  },
  {
    src: 'images/architecture-2.jpg',
    title: 'Helix Atrium',
    category: 'Architecture',
    alt: 'Sweeping white plaster spiral staircase curving upward beneath an oculus skylight'
  },
  {
    src: 'images/people-2.jpg',
    title: 'Dappled Portrait',
    category: 'People',
    alt: 'Monochrome portrait of a young man in a utility jacket shaded by crisp branch shadows'
  },
  {
    src: 'images/travel-2.jpg',
    title: 'Lantern Promenade',
    category: 'Travel',
    alt: 'Pathway in Arashiyama lined with softly glowing kimono fabric cylinders at twilight'
  },
  {
    src: 'images/nature-3.jpg',
    title: 'Morning Fern',
    category: 'Nature',
    alt: 'Unfurling forest fern frond jeweled with fine morning dew droplets in diffused shade'
  },
  {
    src: 'images/architecture-3.jpg',
    title: 'Fjord Pavilion',
    category: 'Architecture',
    alt: 'Glass and timber cantilevered concert hall glowing warmly at blue hour over calm fjord water'
  },
  {
    src: 'images/people-3.jpg',
    title: 'Street Musician, Toledo',
    category: 'People',
    alt: 'Woman in white linen seated against weathered stone playing a traditional wooden nyckelharpa'
  },
  {
    src: 'images/travel-3.jpg',
    title: 'Misty Pier',
    category: 'Travel',
    alt: 'Weathered wooden jetty extending across rocky shallows into dense white horizon fog'
  },
  {
    src: 'images/nature-4.jpg',
    title: 'Basalt Cathedral',
    category: 'Nature',
    alt: 'Hexagonal volcanic sea stacks rising from foaming surf along a dark slate beach'
  },
  {
    src: 'images/architecture-4.jpg',
    title: 'Concrete Canyon Light',
    category: 'Architecture',
    alt: 'Angled raw concrete walls framing bright courtyard sky inside a sculptural modern atrium'
  },
  {
    src: 'images/people-4.jpg',
    title: 'Wrought Iron Portrait',
    category: 'People',
    alt: 'Woman in tortoiseshell glasses and striped knit standing calmly beside ornate black ironwork'
  },
  {
    src: 'images/travel-4.jpg',
    title: 'Seochon Timber Lane',
    category: 'Travel',
    alt: 'Sunlit tiled-roof hanok café with open wooden shutters along a quiet lane in Seoul'
  },
  {
    src: 'images/nature-5.jpg',
    title: 'Porcelain Iris',
    category: 'Nature',
    alt: 'Translucent pale lavender and cream iris petals illuminated delicately against shadow'
  },
  {
    src: 'images/architecture-5.jpg',
    title: 'Coffer Skylight',
    category: 'Architecture',
    alt: 'Symmetrical concrete waffle ceiling grid converging toward a bright square overhead skylight'
  },
  {
    src: 'images/people-5.jpg',
    title: 'Afternoon Violin, Palermo',
    category: 'People',
    alt: 'Violinist in a dark vest and flat cap playing beside textured limestone in warm Sicilian light'
  },
  {
    src: 'images/travel-5.jpg',
    title: 'Dotonbori Canal',
    category: 'Travel',
    alt: 'Electric evening reflections dancing along dark canal water beneath neon storefronts in Osaka'
  },
  {
    src: 'images/nature-6.jpg',
    title: 'Ginkgo Reverie',
    category: 'Nature',
    alt: 'Golden autumn ginkgo leaves floating across dark stillness inside a carved temple stone basin'
  },
  {
    src: 'images/architecture-6.jpg',
    title: 'Plaster Aperture',
    category: 'Architecture',
    alt: 'Minimal white sculpted plaster opening layered in soft diffused daylight and geometric shadow'
  },
  {
    src: 'images/people-6.jpg',
    title: 'Still Gaze',
    category: 'People',
    alt: 'Intimate close-up portrait in muted overcast daylight with quiet eye contact and shallow focus'
  },
  {
    src: 'images/travel-6.jpg',
    title: 'Shinjuku Crossroads',
    category: 'Travel',
    alt: 'Pedestrians crossing an illuminated Tokyo intersection framed by towering blue-hour facades'
  }
];

const CATEGORIES = ['All', 'Nature', 'Architecture', 'People', 'Travel'];

let activeCategory = 'All';
let filteredPhotos = [...PHOTOS];
let currentIndex = 0;
let lastTrigger = null;
let filterTimerId = null;
let closeTimerId = null;
let touchStartX = 0;
let touchStartY = 0;

const filterBar = document.getElementById('filterBar');
const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxFallback = document.getElementById('lightboxFallback');
const lightboxFallbackTitle = document.getElementById('lightboxFallbackTitle');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxClose = document.getElementById('lightboxClose');

/* Calculate the number of photos belonging to a category */
function getCategoryCount(category) {
  if (category === 'All') return PHOTOS.length;
  return PHOTOS.filter((photo) => photo.category === category).length;
}

/* Return the list of photos matching the active filter category */
function getFilteredPhotos(category) {
  if (category === 'All') return [...PHOTOS];
  return PHOTOS.filter((photo) => photo.category === category);
}

/* Build and render the category filter pills with item counts */
function renderFilterBar() {
  const fragment = document.createDocumentFragment();

  CATEGORIES.forEach((category) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-pill';
    btn.dataset.category = category;
    btn.setAttribute('aria-pressed', String(category === activeCategory));

    const label = document.createElement('span');
    label.textContent = category;

    const count = document.createElement('span');
    count.className = 'filter-count';
    count.textContent = String(getCategoryCount(category));

    btn.append(label, count);
    btn.addEventListener('click', () => handleFilterSelect(category));
    fragment.appendChild(btn);
  });

  filterBar.replaceChildren(fragment);
}

/* Update aria-pressed state across all filter buttons */
function syncFilterButtons() {
  filterBar.querySelectorAll('.filter-pill').forEach((btn) => {
    const isSelected = btn.dataset.category === activeCategory;
    btn.setAttribute('aria-pressed', String(isSelected));
  });
}

/* Create a neutral placeholder block inside a card when an image fails to load */
function createPlaceholderElement(photo) {
  const box = document.createElement('div');
  box.className = 'card-placeholder';

  const cat = document.createElement('span');
  cat.className = 'card-placeholder-cat';
  cat.textContent = photo.category;

  const title = document.createElement('span');
  title.className = 'card-placeholder-title';
  title.textContent = photo.title;

  box.append(cat, title);
  return box;
}

/* Build and render all photo cards for the active filtered list */
function renderGalleryGrid() {
  const fragment = document.createDocumentFragment();

  filteredPhotos.forEach((photo, index) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.setAttribute('role', 'listitem');

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'gallery-card';
    card.setAttribute('aria-label', `View ${photo.title} (${photo.category})`);

    const img = document.createElement('img');
    img.className = 'card-img';
    img.src = photo.src;
    img.alt = photo.alt;
    img.loading = 'lazy';

    img.addEventListener('error', () => {
      if (img.parentNode === card) {
        card.replaceChild(createPlaceholderElement(photo), img);
      }
    });

    const overlay = document.createElement('span');
    overlay.className = 'card-overlay';
    overlay.setAttribute('aria-hidden', 'true');

    const categoryEl = document.createElement('span');
    categoryEl.className = 'card-category';
    categoryEl.textContent = photo.category;

    const titleEl = document.createElement('span');
    titleEl.className = 'card-title';
    titleEl.textContent = photo.title;

    overlay.append(categoryEl, titleEl);
    card.append(img, overlay);

    card.addEventListener('click', () => openLightbox(index, card));

    item.appendChild(card);
    fragment.appendChild(item);
  });

  galleryGrid.replaceChildren(fragment);
}

/* Filter photos with a smooth fade-out and fade-in transition (~250ms) */
function handleFilterSelect(nextCategory) {
  if (nextCategory === activeCategory) return;

  activeCategory = nextCategory;
  syncFilterButtons();

  if (filterTimerId) {
    clearTimeout(filterTimerId);
    filterTimerId = null;
  }

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const applyFilter = () => {
    filteredPhotos = getFilteredPhotos(activeCategory);
    renderGalleryGrid();
    galleryGrid.classList.remove('is-filtering');
  };

  if (prefersReducedMotion) {
    applyFilter();
    return;
  }

  galleryGrid.classList.add('is-filtering');
  filterTimerId = setTimeout(() => {
    filterTimerId = null;
    applyFilter();
  }, 250);
}

/* Display the photo at currentIndex inside the lightbox dialog */
function updateLightboxContent() {
  const photo = filteredPhotos[currentIndex];
  if (!photo) return;

  lightboxFallback.hidden = true;
  lightboxImage.hidden = false;
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;
  lightboxTitle.textContent = photo.title;
  lightboxCategory.textContent = photo.category;
  lightboxCounter.textContent = `${currentIndex + 1} / ${filteredPhotos.length}`;
}

/* Open the lightbox dialog for a chosen photo index and lock background scroll */
function openLightbox(index, triggerButton) {
  if (!filteredPhotos.length) return;

  if (closeTimerId) {
    clearTimeout(closeTimerId);
    closeTimerId = null;
  }

  currentIndex = ((index % filteredPhotos.length) + filteredPhotos.length) % filteredPhotos.length;
  lastTrigger = triggerButton || document.activeElement;

  updateLightboxContent();

  document.documentElement.classList.add('scroll-locked');
  document.body.classList.add('scroll-locked');

  if (typeof lightbox.showModal === 'function') {
    if (!lightbox.open) lightbox.showModal();
  } else {
    lightbox.setAttribute('open', '');
  }

  requestAnimationFrame(() => {
    lightbox.classList.add('is-open');
    lightboxClose.focus({ preventScroll: true });
  });
}

/* Close the lightbox dialog cleanly, unlock scroll, and restore card focus */
function closeLightbox() {
  if (closeTimerId) {
    clearTimeout(closeTimerId);
    closeTimerId = null;
  }

  lightbox.classList.remove('is-open');

  const finalizeClose = () => {
    closeTimerId = null;
    if (typeof lightbox.close === 'function' && lightbox.open) {
      lightbox.close();
    } else {
      lightbox.removeAttribute('open');
    }

    document.documentElement.classList.remove('scroll-locked');
    document.body.classList.remove('scroll-locked');

    if (lastTrigger && typeof lastTrigger.focus === 'function' && lastTrigger.isConnected) {
      lastTrigger.focus({ preventScroll: true });
      lastTrigger = null;
    }
  };

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    finalizeClose();
  } else {
    closeTimerId = setTimeout(finalizeClose, 220);
  }
}

/* Navigate forward or backward within the currently filtered photos, wrapping around */
function stepLightbox(direction) {
  if (!filteredPhotos.length) return;
  const total = filteredPhotos.length;
  currentIndex = (currentIndex + direction + total) % total;
  updateLightboxContent();
}

/* Attach all event listeners for lightbox controls, keyboard, backdrop, and swipe */
function bindEvents() {
  lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  lightboxNext.addEventListener('click', () => stepLightbox(1));
  lightboxClose.addEventListener('click', closeLightbox);

  lightboxImage.addEventListener('error', () => {
    const photo = filteredPhotos[currentIndex];
    lightboxImage.hidden = true;
    lightboxFallbackTitle.textContent = photo ? photo.title : '';
    lightboxFallback.hidden = false;
  });

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  lightbox.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    const isDialogOpen = lightbox.hasAttribute('open') || lightbox.open || lightbox.classList.contains('is-open');
    if (!isDialogOpen) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepLightbox(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepLightbox(-1);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox();
    }
  });

  lightbox.addEventListener(
    'touchstart',
    (event) => {
      if (!event.changedTouches || !event.changedTouches.length) return;
      touchStartX = event.changedTouches[0].clientX;
      touchStartY = event.changedTouches[0].clientY;
    },
    { passive: true }
  );

  lightbox.addEventListener(
    'touchend',
    (event) => {
      if (!event.changedTouches || !event.changedTouches.length) return;
      const dx = event.changedTouches[0].clientX - touchStartX;
      const dy = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );
}

/* Initialize filter bar, photo grid, and interaction listeners on startup */
function initGallery() {
  renderFilterBar();
  renderGalleryGrid();
  bindEvents();
}

document.addEventListener('DOMContentLoaded', initGallery);
