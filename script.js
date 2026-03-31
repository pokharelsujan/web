/* ===========================
   Sujan Pokharel — Personal Website
   script.js
   =========================== */

// ── Hamburger menu toggle ──────────────────────────────────────────────────
(function () {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close menu when a nav link is clicked (mobile)
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}());


// ── Active nav link on scroll (index page) ────────────────────────────────
(function () {
  if (!document.querySelector('.page-home')) return;

  var sections = document.querySelectorAll('section[id], header[id]');
  var navItems = document.querySelectorAll('.nav-links a:not([href*="photography"])');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      navItems.forEach(function (a) {
        var href = a.getAttribute('href').replace('#', '');
        a.classList.toggle('active', href === entry.target.id);
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(function (s) { observer.observe(s); });
}());


// ── Photography gallery filter ─────────────────────────────────────────────
(function () {
  var filterBtns = document.querySelectorAll('.filter-btn');
  var photoItems = document.querySelectorAll('.photo-item');

  if (!filterBtns.length) return;

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');

      // Update active button
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      // Show / hide items
      photoItems.forEach(function (item) {
        var category = item.getAttribute('data-category');
        var show = filter === 'all' || category === filter;
        item.classList.toggle('visible', show);
      });
    });
  });
}());


// ── Lightbox ───────────────────────────────────────────────────────────────
(function () {
  var lightbox       = document.getElementById('lightbox');
  var lightboxImg    = document.getElementById('lightboxImg');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var lightboxClose  = document.getElementById('lightboxClose');

  if (!lightbox) return;

  // Open lightbox on photo click
  document.querySelectorAll('.photo-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var caption    = item.getAttribute('data-caption') || '';
      var placeholder = item.querySelector('.photo-placeholder');

      // Use real image if available, otherwise generate an SVG placeholder
      var imgEl = item.querySelector('img');
      if (imgEl) {
        lightboxImg.src = imgEl.src;
        lightboxImg.alt = caption;
      } else {
        // Render the placeholder emoji/label as inline SVG for lightbox
        var label = placeholder
          ? (placeholder.querySelector('span') || {}).textContent || '📷'
          : '📷';
        var bgColor = placeholder
          ? (placeholder.style.getPropertyValue('--bg-color') || '#1e293b')
          : '#1e293b';
        var svg = [
          '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">',
          '<rect width="800" height="600" fill="' + bgColor + '"/>',
          '<text x="400" y="280" font-size="120" text-anchor="middle" dominant-baseline="middle">' + label + '</text>',
          '<text x="400" y="380" font-size="24" fill="rgba(255,255,255,0.7)" text-anchor="middle">' + caption + '</text>',
          '</svg>'
        ].join('');
        lightboxImg.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        lightboxImg.alt = caption;
      }

      lightboxCaption.textContent = caption;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close lightbox
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) { closeLightbox(); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
}());


// ── Fade-in on scroll via IntersectionObserver ────────────────────────────
(function () {
  var elements = document.querySelectorAll('.fade-in');
  if (!elements.length || !window.IntersectionObserver) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity  = '';
        entry.target.style.transform = '';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  // Initially hide elements that are not in view
  elements.forEach(function (el) {
    var rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight) {
      el.style.opacity  = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    }
    observer.observe(el);
  });
}());
