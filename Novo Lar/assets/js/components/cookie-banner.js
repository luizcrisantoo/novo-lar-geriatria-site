/**
 * components/cookie-banner.js — Banner de cookies / LGPD
 *
 * Pergunta uma vez ao visitante (consentimento salvo no localStorage).
 * O resultado é repassado ao Google Analytics via Consent Mode v2
 * (window.NovoLarAnalytics, definido em analytics.js).
 */

const CookieBanner = (() => {

  function hasAnswered() {
    return window.NovoLarAnalytics?.getConsent() != null;
  }

  function answer(granted) {
    window.NovoLarAnalytics?.setConsent(granted);
    document.getElementById('cookieBanner')?.remove();
  }

  function init() {
    if (hasAnswered()) return;

    const banner = document.createElement('div');
    banner.id = 'cookieBanner';
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Aviso de cookies e privacidade');

    banner.innerHTML = `
      <div class="cookie-banner__content">
        <p>
          Usamos cookies de análise (Google Analytics) para entender como o site é usado
          e melhorá-lo. Eles só são ativados se você aceitar. Saiba mais na nossa
          <a href="privacidade.html" target="_blank" rel="noopener">Política de Privacidade</a>.
        </p>
        <div class="cookie-banner__actions">
          <button class="cookie-banner__btn cookie-banner__btn--decline" id="cookieDecline">
            Recusar
          </button>
          <button class="cookie-banner__btn cookie-banner__btn--accept" id="cookieAccept">
            Aceitar
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(banner);
    document.getElementById('cookieAccept').addEventListener('click', () => answer(true));
    document.getElementById('cookieDecline').addEventListener('click', () => answer(false));
  }

  return { init };

})();

window.CookieBanner = CookieBanner;
