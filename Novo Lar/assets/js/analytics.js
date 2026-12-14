/**
 * analytics.js — Google Analytics 4 com Consent Mode v2
 *
 * Carregado no <head> de todas as páginas, junto do gtag.js.
 * analytics_storage fica NEGADO até o visitante aceitar o banner de cookies.
 * Eventos: whatsapp_click e phone_click (clique em links de WhatsApp e telefone).
 */
(function () {
  var GA_ID = 'G-VE4PDCCPWC';
  var CONSENT_KEY = 'novoLar_cookieConsent_v2'; // 'granted' | 'denied'

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  // Consent Mode v2: tudo negado por padrão
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500
  });

  // Visitante que já aceitou antes
  var stored = null;
  try { stored = localStorage.getItem(CONSENT_KEY); } catch (e) {}
  if (stored === 'granted') {
    gtag('consent', 'update', { analytics_storage: 'granted' });
  }

  gtag('js', new Date());
  gtag('config', GA_ID);

  /** Chamado pelo banner de cookies */
  function setConsent(granted) {
    try { localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied'); } catch (e) {}
    gtag('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied' });
  }

  function getConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }

  // Eventos de clique (delegação: pega também links criados depois, como o do chatbot)
  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest
      ? ev.target.closest('a[href], [data-wa]')
      : null;
    if (!el) return;
    var href = el.getAttribute('href') || '';
    if (el.hasAttribute('data-wa') || href.indexOf('wa.me') !== -1 || href.indexOf('api.whatsapp.com') !== -1) {
      gtag('event', 'whatsapp_click', { link_url: href || 'wa.me', page_path: location.pathname });
    } else if (href.indexOf('tel:') === 0) {
      gtag('event', 'phone_click', { link_url: href, page_path: location.pathname });
    }
  }, true);

  window.NovoLarAnalytics = { setConsent: setConsent, getConsent: getConsent };
})();
