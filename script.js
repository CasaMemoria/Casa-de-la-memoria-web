document.addEventListener('DOMContentLoaded', () => {
  // --- Actualización dinámica del año en el footer ---
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // --- Animación de aparición al hacer scroll ---
  const fadeInElements = document.querySelectorAll('.fade-in');
  const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  fadeInElements.forEach(el => observer.observe(el));

  // --- Menú hamburguesa ---
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      nav.classList.toggle('active');
      navToggle.classList.toggle('active');
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('active');
        navToggle.classList.remove('active');
      });
    });
  }

  // --- Mascota Virtual ---
  const mascotaContainer = document.getElementById('mascota-virtual-container');
  const mascotaTexto = document.getElementById('mascota-texto');
  const mascotaImagen = document.getElementById('mascota-imagen');
  if (mascotaContainer && mascotaTexto && mascotaImagen) {
    const frases = [
      "La memoria es el único paraíso del que no podemos ser expulsados.",
      "Recordar es volver a pasar por el corazón.",
      "Un pueblo que no conoce su historia está condenado a repetirla.",
      "Cada recuerdo es un tesoro que guardamos en el alma.",
      "Explora nuestra galería para ver los rostros de la memoria.",
      "En la sección 'Nuestra Historia' puedes aprender más sobre nosotros.",
      "No olvides tomar un descanso y reflexionar."
    ];
    let activeTimeout = null;
    const mostrarMascota = () => {
      const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
      mascotaTexto.textContent = fraseAleatoria;
      mascotaContainer.classList.add('visible', 'burbuja-visible');
      activeTimeout = setTimeout(() => {
        mascotaContainer.classList.remove('visible', 'burbuja-visible');
      }, 8000);
    };
    const resetTimer = () => {
      clearTimeout(activeTimeout);
      mascotaContainer.classList.remove('visible', 'burbuja-visible');
      setTimeout(mostrarMascota, 2000);
    };
    setInterval(mostrarMascota, 10000);
    mascotaImagen.addEventListener('click', resetTimer);
    mascotaTexto.parentElement.addEventListener('click', () => {
      mascotaContainer.classList.remove('visible', 'burbuja-visible');
      clearTimeout(activeTimeout);
    });
    setTimeout(mostrarMascota, 3000);
  }

  // --- Validación de formulario antes de enviar ---
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', (e) => {
      const evidenceFiles = document.querySelectorAll('input[name="evidence_files[]"]');
      if (evidenceFiles.length === 0) {
        const confirmSubmit = confirm("No has subido ninguna imagen ni video. ¿Deseas continuar?");
        if (!confirmSubmit) {
          e.preventDefault();
        }
      }
    });
  }

  // --- Lightbox ---
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    const lightboxPrev = lightbox.querySelector('.lightbox-prev');
    const lightboxNext = lightbox.querySelector('.lightbox-next');
    const galleryItems = document.querySelectorAll('.galeria-item img');
    let currentIndex = 0;

    const openLightbox = (index) => {
      currentIndex = index;
      const img = galleryItems[index];
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    };

    galleryItems.forEach((img, index) => {
      img.parentElement.addEventListener('click', () => openLightbox(index));
    });

    lightboxClose.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    lightboxPrev.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
      openLightbox(currentIndex);
    });

    lightboxNext.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % galleryItems.length;
      openLightbox(currentIndex);
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxPrev.click();
      if (e.key === 'ArrowRight') lightboxNext.click();
    });
  }

});