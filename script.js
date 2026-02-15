/* ═══════════════════════════════════════════
   Portfolio — Minimal JS
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Mobile nav toggle ────────────────────
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
  });

  // Close mobile nav when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
    });
  });

  // ── Navbar scroll effect ─────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ── Active nav link on scroll ────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinksList = document.querySelectorAll('.nav-link');

  function setActiveLink() {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop - 80;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < bottom) {
        navLinksList.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', setActiveLink);

  // ── Reveal on scroll ─────────────────────
  const revealElements = document.querySelectorAll(
    '.about-grid, .experience-grid, .work-card, .contact-grid, .hero-text, .hero-image'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => observer.observe(el));

  // ── Skill bar animation ──────────────────
  const skillFills = document.querySelectorAll('.skill-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.getAttribute('data-width');
        entry.target.style.width = width + '%';
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  skillFills.forEach(fill => skillObserver.observe(fill));

  // ── Contact form (Web3Forms AJAX) ─────────
  const contactForm = document.getElementById('contactForm');
  const submitBtn = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    try {
      const formData = new FormData(contactForm);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();

      if (result.success) {
        submitBtn.textContent = '✓ Sent!';
        submitBtn.style.background = '#2ecc71';
        contactForm.reset();
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.style.background = '';
          submitBtn.disabled = false;
        }, 3000);
      } else {
        throw new Error('Submission failed');
      }
    } catch (err) {
      submitBtn.textContent = 'Error — Try Again';
      submitBtn.style.background = '#e74c3c';
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
      }, 3000);
    }
  });

  document.querySelectorAll('.work-card').forEach(card => {
    const video = card.querySelector('video');
    if (!video) return;

    card.addEventListener('mouseenter', () => {
      video.play().catch(() => { });
    });

    card.addEventListener('mouseleave', () => {
      video.pause();
    });
  });

  // ── Video lightbox modal ─────────────────
  const modal = document.getElementById('videoModal');
  const modalPlayer = document.getElementById('videoModalPlayer');
  const modalClose = document.getElementById('videoModalClose');
  const modalBack = document.getElementById('videoModalBackdrop');

  function openModal(videoSrc) {
    const source = modalPlayer.querySelector('source');
    source.src = videoSrc;
    modalPlayer.load();
    modal.classList.add('active');
    document.body.classList.add('modal-open');
    modalPlayer.play().catch(() => { });
  }

  function closeModal() {
    modalPlayer.pause();
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
    // Clear source after transition
    setTimeout(() => {
      const source = modalPlayer.querySelector('source');
      source.src = '';
      modalPlayer.load();
    }, 350);
  }

  // Click on work card to open
  document.querySelectorAll('.work-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      const source = card.querySelector('video source');
      if (source) openModal(source.src);
    });
  });

  // Close handlers
  modalClose.addEventListener('click', closeModal);
  modalBack.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

});
