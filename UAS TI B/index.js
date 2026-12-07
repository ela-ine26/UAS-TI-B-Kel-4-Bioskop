document.addEventListener('DOMContentLoaded', () => {
  // === 1. HERO CAROUSEL ===
  const track = document.getElementById('carouselTrack');
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dots .dot');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const carouselEl = document.getElementById('heroCarousel');

  let currentIndex = 0;
  let autoSlideTimer = null;

  function goToSlide(index) {
    if (!track || slides.length === 0) return;
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 4500);
  }

  function stopAutoSlide() {
    if (autoSlideTimer) clearInterval(autoSlideTimer);
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      startAutoSlide();
    });

    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      startAutoSlide();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.dataset.index, 10) || 0;
      goToSlide(idx);
      startAutoSlide();
    });
  });

  if (carouselEl) {
    carouselEl.addEventListener('mouseenter', stopAutoSlide);
    carouselEl.addEventListener('mouseleave', startAutoSlide);
    startAutoSlide();
  }

  // === 2. FILTER & CARI FILM ===
  const searchInput = document.getElementById('searchInput');
  const genreFilter = document.getElementById('genreFilter');
  const cards = document.querySelectorAll('.movie-card');
  const emptyMsg = document.getElementById('emptyMsg');

  function filterMovies() {
    const keyword = searchInput.value.toLowerCase().trim();
    const selectedGenre = genreFilter.value;
    let visibleCount = 0;

    cards.forEach((card) => {
      const title = card.dataset.title || '';
      const genre = card.dataset.genre || '';
      const matchTitle = title.includes(keyword);
      const matchGenre = selectedGenre === 'all' || genre === selectedGenre;

      if (matchTitle && matchGenre) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (emptyMsg) {
      emptyMsg.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  if (searchInput && genreFilter) {
    searchInput.addEventListener('input', filterMovies);
    genreFilter.addEventListener('change', filterMovies);
  }

  // === 3. SALIN KODE PROMO ===
  const copyPromoBtn = document.getElementById('copyPromoBtn');
  const promoText = document.getElementById('promoText');

  if (copyPromoBtn && promoText) {
    copyPromoBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(promoText.textContent.trim());
      copyPromoBtn.textContent = 'Tersalin!';
      setTimeout(() => {
        copyPromoBtn.textContent = 'Salin Kode';
      }, 2000);
    });
  }
});