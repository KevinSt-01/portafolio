/* ============================================================
   script.js — Portfolio KevinSt
   Módulos:
   1. Navbar: scroll + modo activo + hamburguesa
   2. Modo oscuro / claro
   3. Typewriter — nombre hero
   4. Texto rotativo — hero subtítulo
   5. Reveal al scroll (IntersectionObserver)
   6. Animación de barras de habilidades
   7. Formulario de contacto (validación)
   8. Año en footer
============================================================ */

/* ============================================================
   1. NAVBAR
============================================================ */
const navbar    = document.getElementById('navbar');
const navLinks  = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');
const allLinks  = document.querySelectorAll('.nav-link');
const sections  = document.querySelectorAll('section[id]');

/* Fondo del navbar al hacer scroll */
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveLink();
});

/* Resaltar el link activo según la sección visible */
function updateActiveLink() {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.id;
  });
  allLinks.forEach(link => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${current}`
    );
  });
}

/* Menú hamburguesa (móvil) */
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

/* Cerrar menú al hacer clic en un link */
allLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ============================================================
   2. MODO OSCURO / CLARO
============================================================ */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const html        = document.documentElement;

/* Guardar preferencia en localStorage */
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark'
    ? 'fa-solid fa-sun'    /* ícono sol en modo oscuro (para pasar a claro) */
    : 'fa-solid fa-moon';  /* ícono luna en modo claro (para pasar a oscuro) */
}

/* ============================================================
   3. TYPEWRITER — nombre en el hero
============================================================ */
const typedEl   = document.getElementById('typedName');
const targetTxt = 'Kevin Stiven Toro';
let charIndex   = 0;
let isDeleting  = false;

function typeWriter() {
  if (!isDeleting && charIndex < targetTxt.length) {
    typedEl.textContent = targetTxt.slice(0, ++charIndex);
    setTimeout(typeWriter, 120);

  } else if (!isDeleting && charIndex === targetTxt.length) {
    /* Pausa antes de borrar (solo la primera vez; luego se detiene) */
    /* Puedes activar el borrado si prefieres un loop:
       isDeleting = true;
       setTimeout(typeWriter, 2000);
    */
    /* Aquí simplemente dejamos el nombre estático */
    return;
  }
}

/* Iniciar con un pequeño delay para que la página cargue */
setTimeout(typeWriter, 600);

/* ============================================================
   4. TEXTO ROTATIVO — hero subtítulo
============================================================ */
const rotatingEl   = document.getElementById('rotatingText');
const rotatingItems = [
  'soluciones con Python 🐍',
  'interfaces web ',
  'apps de escritorio con Tkinter ',
  'bases de datos ',
];
let rotIdx    = 0;
let rotChar   = 0;
let rotDelete = false;

function rotateText() {
  const current = rotatingItems[rotIdx];

  if (!rotDelete && rotChar <= current.length) {
    rotatingEl.textContent = current.slice(0, rotChar++);
    setTimeout(rotateText, 60);

  } else if (!rotDelete && rotChar > current.length) {
    rotDelete = true;
    setTimeout(rotateText, 2200); /* pausa mostrando el texto */

  } else if (rotDelete && rotChar > 0) {
    rotatingEl.textContent = current.slice(0, rotChar--);
    setTimeout(rotateText, 40);

  } else {
    rotDelete = false;
    rotIdx = (rotIdx + 1) % rotatingItems.length;
    rotChar = 0;
    setTimeout(rotateText, 400);
  }
}

rotateText();

/* ============================================================
   5. REVEAL AL SCROLL (IntersectionObserver)
============================================================ */

const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);



revealEls.forEach(el => revealObserver.observe(el));


/* ============================================================
   6. ANIMACIÓN BARRAS DE HABILIDADES
============================================================ */
const skillFills = document.querySelectorAll('.skill-fill');

/* Disparar cuando la sección entre al viewport */
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const pct = entry.target.getAttribute('data-pct');
        entry.target.style.width = pct + '%';
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

skillFills.forEach(fill => skillObserver.observe(fill));

/* ============================================================
   7. FORMULARIO DE CONTACTO
============================================================ */
const contactForm  = document.getElementById('contactForm');
const formSuccess  = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  /* Limpiar errores previos */
  clearErrors();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  let   valid   = true;

  /* Validaciones */
  if (!name) {
    showError('nameError', 'Por favor, ingresa tu nombre.');
    valid = false;
  }

  if (!email) {
    showError('emailError', 'Por favor, ingresa tu correo electrónico.');
    valid = false;
  } else if (!isValidEmail(email)) {
    showError('emailError', 'El formato del correo no es válido.');
    valid = false;
  }

  if (!message || message.length < 10) {
    showError('messageError', 'El mensaje debe tener al menos 10 caracteres.');
    valid = false;
  }

  if (!valid) return;

  /* Simulación de envío exitoso */
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.disabled   = true;
  submitBtn.innerHTML  = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando…';

  emailjs.send("service_3jmygjt", "template_b2rv7aq",{   
    name: name,
    email: email,
    message: message
})

.then(() => {
    contactForm.reset(); 
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class = "fa-solid fa-paper-plane"></i> Enviar mensaje';
    formSuccess.classList.add('show');

    setTimeout(() => formSuccess.classList.remove('show'), 4000);
})

.catch((error) =>{  
    console.error(error); 
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class = "fa-solid fa-papper-plane"></i> Enviar mensaje';
    alert("Error al enviar el mensaje");
});
});

/* Helpers de validación */
function showError(id, msg) {
  document.getElementById(id).textContent = msg;
}

function clearErrors() {
  document.querySelectorAll('.form-error').forEach(el => el.textContent = '');
  formSuccess.classList.remove('show');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}




/* ============================================================
   BONUS: Cursor personalizado (sutil glow al mover)
============================================================ */
const cursor = document.createElement('div');
cursor.style.cssText = `
  position: fixed;
  width: 8px; height: 8px;
  background: var(--accent);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  transition: transform 0.1s ease, opacity 0.3s ease;
  mix-blend-mode: difference;
`;
document.body.appendChild(cursor);

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

/* Ocultar en móviles (no hay cursor) */
if (window.matchMedia('(pointer: coarse)').matches) {
  cursor.style.display = 'none';
}
