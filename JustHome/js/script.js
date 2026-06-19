// ===== Initialize all Bootstrap Carousels =====
document.addEventListener('DOMContentLoaded', function() {
  console.log('JustHome page loaded successfully!');

  // Optional: Add click handlers for property cards
  const viewLinks = document.querySelectorAll('.view-link');
  viewLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      alert('Property details coming soon!');
    });
  });

  // Optional: Add click handlers for favorite buttons
  const favButtons = document.querySelectorAll('.pc-fav');
  favButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const icon = this.querySelector('i');
      if (icon.classList.contains('bi-heart')) {
        icon.classList.remove('bi-heart');
        icon.classList.add('bi-heart-fill');
        icon.style.color = '#e74c3c';
      } else {
        icon.classList.remove('bi-heart-fill');
        icon.classList.add('bi-heart');
        icon.style.color = '';
      }
    });
  });

  // Optional: Add click handlers for compare buttons
  const compareBtns = document.querySelectorAll('.pc-compare');
  compareBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      alert('Compare feature coming soon!');
    });
  });

  // Optional: Inquire button handler
  const inquireBtn = document.querySelector('.btn-inquire');
  if (inquireBtn) {
    inquireBtn.addEventListener('click', function() {
      alert('Inquiry form coming soon!');
    });
  }

  // Optional: Hotline button handler
  const hotlineBtn = document.querySelector('.btn-hotline');
  if (hotlineBtn) {
    hotlineBtn.addEventListener('click', function() {
      alert('Calling hotline: 16223');
    });
  }

  // Optional: Log carousel events for debugging
  const carousels = document.querySelectorAll('.carousel');
  carousels.forEach(carousel => {
    carousel.addEventListener('slid.bs.carousel', function(e) {
      console.log('Carousel slid to slide:', e.to);
    });
  });
});