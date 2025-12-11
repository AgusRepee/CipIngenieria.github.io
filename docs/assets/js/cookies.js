// Cookie Consent Banner
(function() {
  'use strict';

  // Configuración
  const COOKIE_NAME = 'cip_cookie_consent';
  const COOKIE_EXPIRY_DAYS = 365;

  // Crear banner de cookies
  function createCookieBanner() {
    // Verificar si ya hay consentimiento
    if (getCookie(COOKIE_NAME)) {
      return;
    }

    // Crear el banner
    const banner = document.createElement('div');
    banner.id = 'cookieBanner';
    banner.className = 'cookie-banner position-fixed bottom-0 start-0 end-0 bg-dark text-white p-4 shadow-lg';
    banner.style.zIndex = '10000';
    banner.innerHTML = `
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-8 mb-3 mb-lg-0">
            <h5 class="mb-2">🍪 Uso de Cookies</h5>
            <p class="mb-0 small">
              Este sitio web utiliza cookies para mejorar su experiencia de navegación y analizar el tráfico del sitio. 
              Al continuar navegando, acepta nuestro uso de cookies. 
              <a href="politica-privacidad.html" class="text-white text-decoration-underline" target="_blank">Más información</a>
            </p>
          </div>
          <div class="col-lg-4 text-lg-end">
            <div class="d-flex gap-2 justify-content-lg-end flex-wrap">
              <button id="acceptCookies" class="btn btn-primary btn-sm">
                Aceptar
              </button>
              <button id="rejectCookies" class="btn btn-outline-light btn-sm">
                Rechazar
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(banner);

    // Event listeners
    document.getElementById('acceptCookies').addEventListener('click', () => {
      setCookie(COOKIE_NAME, 'accepted', COOKIE_EXPIRY_DAYS);
      banner.style.transition = 'transform 0.3s ease';
      banner.style.transform = 'translateY(100%)';
      setTimeout(() => banner.remove(), 300);
    });

    document.getElementById('rejectCookies').addEventListener('click', () => {
      setCookie(COOKIE_NAME, 'rejected', COOKIE_EXPIRY_DAYS);
      banner.style.transition = 'transform 0.3s ease';
      banner.style.transform = 'translateY(100%)';
      setTimeout(() => banner.remove(), 300);
    });
  }

  // Funciones de cookies
  function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = `expires=${date.toUTCString()}`;
    document.cookie = `${name}=${value};${expires};path=/;SameSite=Lax`;
  }

  function getCookie(name) {
    const nameEQ = `${name}=`;
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  }

  // Inicializar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createCookieBanner);
  } else {
    createCookieBanner();
  }
})();

