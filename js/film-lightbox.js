document.addEventListener('DOMContentLoaded', function () {
  var grids = document.querySelectorAll('.film-grid');
  if (!grids.length) return;

  var overlay = document.createElement('div');
  overlay.className = 'film-lightbox';
  overlay.innerHTML =
    '<button class="film-lightbox-close" aria-label="Close">&times;</button>' +
    '<button class="film-lightbox-prev" aria-label="Previous image">&#8249;</button>' +
    '<img class="film-lightbox-img" src="" alt="">' +
    '<button class="film-lightbox-next" aria-label="Next image">&#8250;</button>' +
    '<div class="film-lightbox-counter"></div>';
  document.body.appendChild(overlay);

  var imgEl = overlay.querySelector('.film-lightbox-img');
  var counterEl = overlay.querySelector('.film-lightbox-counter');

  var currentImages = [];
  var currentIndex = 0;

  function show(index) {
    currentIndex = (index + currentImages.length) % currentImages.length;
    var source = currentImages[currentIndex];
    imgEl.src = source.getAttribute('src');
    imgEl.alt = source.getAttribute('alt') || '';
    counterEl.textContent = (currentIndex + 1) + ' / ' + currentImages.length;
  }

  function open(images, index) {
    currentImages = images;
    show(index);
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  grids.forEach(function (grid) {
    var images = Array.prototype.slice.call(grid.querySelectorAll('img'));
    images.forEach(function (img, index) {
      img.addEventListener('click', function () { open(images, index); });
    });
  });

  overlay.querySelector('.film-lightbox-close').addEventListener('click', close);
  overlay.querySelector('.film-lightbox-prev').addEventListener('click', function () { show(currentIndex - 1); });
  overlay.querySelector('.film-lightbox-next').addEventListener('click', function () { show(currentIndex + 1); });

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) close();
  });

  document.addEventListener('keydown', function (e) {
    if (!overlay.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(currentIndex - 1);
    if (e.key === 'ArrowRight') show(currentIndex + 1);
  });
});
