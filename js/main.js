// ============================
// MENÚ HAMBURGUESA (MOBILE)
// ============================
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenuPanel = document.getElementById('mobileMenuPanel');

  if (menuToggle && mobileMenuPanel) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mobileMenuPanel.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // ============================
  // LOADER: tapar la página hasta que el hero esté listo
  // ============================
  const pageLoader = document.getElementById('pageLoader');

  function revealPage() {
    if (pageLoader) {
      pageLoader.classList.add('is-hidden');
    }
    document.body.classList.add('is-loaded');
  }

  const heroVideoEl = document.querySelector('.hero-video');

  if (heroVideoEl && pageLoader) {
    if (heroVideoEl.readyState >= 2) {
      revealPage();
    } else {
      heroVideoEl.addEventListener('loadeddata', revealPage, { once: true });
    }
    setTimeout(revealPage, 4000);
  } else {
    revealPage();
  }

  // ============================
  // APARICIÓN AL SCROLLEAR
  // ============================
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
  }

  // ============================
  // HEADER FINO AL SCROLLEAR
  // ============================
  const nav = document.querySelector('.nav');
  if (nav) {
    const updateNavState = function () {
      nav.classList.toggle('nav--scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', updateNavState, { passive: true });
    updateNavState();
  }

  // ============================
  // FORMULARIO DE CONTACTO (abre Gmail web)
  // ============================
  const contactoForm = document.getElementById('contactoForm');
  if (contactoForm) {
    contactoForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const nombre = document.getElementById('nombre').value;
      const empresa = document.getElementById('empresa').value;
      const email = document.getElementById('email').value;
      const telefono = document.getElementById('telefono').value;
      const motivo = contactoForm.querySelector('input[name="motivo"]:checked').value;
      const mensaje = document.getElementById('mensaje').value;

      const subject = encodeURIComponent('Consulta desde la web — ' + motivo);
      const bodyLines = [
        'Nombre: ' + nombre,
        empresa ? 'Empresa: ' + empresa : null,
        'Email: ' + email,
        telefono ? 'Teléfono: ' + telefono : null,
        'Motivo: ' + motivo,
        '',
        'Mensaje:',
        mensaje
      ].filter(Boolean);
      const body = encodeURIComponent(bodyLines.join('\n'));

      const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=info@agrosolterra.com'
        + '&su=' + subject + '&body=' + body;

      window.open(gmailUrl, '_blank');

      const feedback = document.getElementById('formFeedback');
      if (feedback) {
        feedback.hidden = false;
      }
    });
  }

  // ============================
  // CARRUSEL VERTICAL (fade)
  // ============================
  const carousel = document.getElementById('carouselDistribucion');
  if (carousel) {
    const slides = carousel.querySelectorAll('img');
    let current = 0;
    setInterval(function () {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 1750);
  }
});
