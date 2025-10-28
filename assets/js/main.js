// Smooth scroll enhancements & snap fallback
(function () {
  const container = document.querySelector('.snap-container');
  if (!container) return;

  // If CSS scroll-snap isn't fully supported, add wheel-based snapping
  let isThrottled = false;
  let currentIndex = 0;
  const sections = Array.from(container.querySelectorAll('.snap'));

  function scrollToIndex(index) {
    const clamped = Math.max(0, Math.min(sections.length - 1, index));
    currentIndex = clamped;
    sections[clamped].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  container.addEventListener('wheel', (e) => {
    if (isThrottled) return;
    const delta = Math.sign(e.deltaY);
    if (!delta) return;
    isThrottled = true;
    scrollToIndex(currentIndex + delta);
    setTimeout(() => { isThrottled = false; }, 800);
  }, { passive: true });

  // Update index on scroll end
  let scrollTimeout;
  container.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      let closest = 0;
      let min = Number.POSITIVE_INFINITY;
      const top = container.scrollTop;
      sections.forEach((sec, i) => {
        const dist = Math.abs(sec.offsetTop - top);
        if (dist < min) { min = dist; closest = i; }
      });
      currentIndex = closest;
    }, 150);
  });
})();

// Simple image cycling (click to next image)
(function () {
  const book = document.getElementById('editorial-book');
  const numberEl = document.querySelector('.page-number');
  const totalEl = document.querySelector('.page-total');
  if (!book || !numberEl || !totalEl) return;

  const imgs = [
    'images/book1.jpg.jpg',
    'images/book2.jpg.jpg',
    'images/book3.jpg.jpg',
    'images/book4.jpg.jpg',
    'images/book5.jpg.jpg'
  ];

  const cover = book.querySelector('.book-cover');
  if (!cover) return;
  const displayImgEl = cover.querySelector('img');
  if (!displayImgEl) return;

  let idx = 0;
  function render() {
    displayImgEl.src = imgs[idx];
    numberEl.textContent = String(idx + 1);
    totalEl.textContent = '/ 5';
  }
  function next() {
    idx = (idx + 1) % imgs.length;
    render();
  }

  book.addEventListener('click', next);
  render();
})();


