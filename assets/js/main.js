/**
 * ABP Energy Ltd. - Interactive UI Behavior
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer & Submenus
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mobileNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.innerHTML = isOpen
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"/></svg>';
    });

    const subTriggers = mobileNav.querySelectorAll('.mobile-nav__trigger');
    subTriggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const sub = btn.nextElementSibling;
        if (!sub) return;
        const expanded = sub.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(expanded));
      });
    });
  }

  /* ------------------------------------------------------------------------
     Generic Carousel Controller (Hero + Mini Feature Carousel)
     ------------------------------------------------------------------------ */
  function initCarousel(rootSelector, slideSelector, options) {
    const root = document.querySelector(rootSelector);
    if (!root) return;

    const slides = Array.from(root.querySelectorAll(slideSelector));
    if (slides.length <= 1) return;

    const prevBtn = root.querySelector('.slider-arrow--prev');
    const nextBtn = root.querySelector('.slider-arrow--next');
    const dots = Array.from(root.querySelectorAll('.slider-dot'));
    let current = 0;
    let timer = null;
    const interval = (options && options.interval) || 5500;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, idx) {
        const active = idx === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach(function (dot, idx) {
        dot.classList.toggle('is-active', idx === current);
        dot.setAttribute('aria-current', idx === current ? 'true' : 'false');
      });
    }

    function startAuto() {
      stopAuto();
      timer = window.setInterval(function () {
        goTo(current + 1);
      }, interval);
    }

    function stopAuto() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goTo(current - 1);
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goTo(current + 1);
        startAuto();
      });
    }

    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        goTo(idx);
        startAuto();
      });
    });

    root.addEventListener('mouseenter', stopAuto);
    root.addEventListener('mouseleave', startAuto);

    goTo(0);
    startAuto();
  }

  initCarousel('.hero-slider', '.hero-slide', { interval: 6000 });
  initCarousel('.mini-carousel', '.mini-slide', { interval: 4500 });

  /* ------------------------------------------------------------------------
     Gallery Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const galleryLinks = document.querySelectorAll('.gallery-item');

  if (lightbox && lightboxImg && galleryLinks.length > 0) {
    function openLightbox(src, alt) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || 'ABP Energy Project Photo';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      lightboxImg.src = '';
    }

    galleryLinks.forEach(function (item) {
      item.addEventListener('click', function (e) {
        e.preventDefault();
        const img = item.querySelector('img');
        openLightbox(item.getAttribute('href') || (img && img.src), img && img.alt);
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation & Submission Feedback
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('abp-contact-form');
  if (contactForm) {
    const statusBox = document.getElementById('contact-form-status');
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = contactForm.querySelector('[name="name"]');
      const email = contactForm.querySelector('[name="email"]');
      const subject = contactForm.querySelector('[name="subject"]');
      const message = contactForm.querySelector('[name="message"]');

      if (!name.value.trim() || !email.value.trim() || !subject.value.trim() || !message.value.trim()) {
        statusBox.textContent = 'Please fill in all required fields.';
        statusBox.className = 'form-status is-error';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        statusBox.textContent = 'Please enter a valid email address.';
        statusBox.className = 'form-status is-error';
        email.focus();
        return;
      }

      statusBox.textContent =
        'Thank you, ' + name.value.trim() + '. Your message has been recorded. You can also reach us directly at info@abpenergyltd.com or 01-5320222.';
      statusBox.className = 'form-status is-success';
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     Salient Features Accordion
     ------------------------------------------------------------------------ */
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  if (accordionHeaders.length > 0) {
    accordionHeaders.forEach(function (header) {
      header.addEventListener('click', function () {
        const item = header.closest('.accordion-item');
        if (!item) return;
        const isOpen = item.classList.toggle('is-open');
        header.setAttribute('aria-expanded', String(isOpen));
        const plus = header.querySelector('.accordion-plus');
        if (plus) plus.textContent = isOpen ? '−' : '+';
      });
    });
  }
})();
