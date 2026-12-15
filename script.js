const year = document.querySelector('#current-year');
if (year) year.textContent = String(new Date().getFullYear());

const ANALYTICS_CONSENT_KEY = 'vz_analytics_consent';
const measurementId = window.VZ_ANALYTICS_CONFIG?.measurementId || '';
const analyticsEnabled = ['https://vanessazillig.com', 'https://www.vanessazillig.com'].includes(location.origin)
  && /^G-[A-Z0-9]+$/i.test(measurementId);
const disableKey = `ga-disable-${measurementId}`;
let sessionConsent = null;

function getConsent() {
  try {
    return localStorage.getItem(ANALYTICS_CONSENT_KEY);
  } catch {
    return sessionConsent;
  }
}

function setConsent(value) {
  sessionConsent = value;
  try {
    if (value) localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
    else localStorage.removeItem(ANALYTICS_CONSENT_KEY);
  } catch {
    // Consent can still be honored for the current page when storage is unavailable.
  }
  window[disableKey] = value !== 'granted';
}

function loadAnalytics() {
  if (!analyticsEnabled || getConsent() !== 'granted') return;
  window[disableKey] = false;
  if (window.__vzAnalyticsLoaded) return;

  window.__vzAnalyticsLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { anonymize_ip: true, send_page_view: true });
}

function showConsentBanner() {
  if (getConsent() || document.querySelector('.analytics-consent')) return;

  const banner = document.createElement('aside');
  banner.className = 'analytics-consent';
  banner.setAttribute('aria-label', 'Preferências de métricas');
  banner.innerHTML = `
    <div class="analytics-consent__content">
      <p><strong>Métricas de uso</strong><br>Podemos usar dados anônimos de navegação para entender visitas e cliques de contato. Nenhum conteúdo clínico ou mensagem do WhatsApp é enviado ao Analytics.</p>
      <div class="analytics-consent__actions">
        <button type="button" class="button button--small analytics-consent__accept">Aceitar</button>
        <button type="button" class="analytics-consent__decline">Recusar</button>
        <a href="./privacy.html">Privacidade</a>
      </div>
    </div>`;

  function saveChoice(value) {
    setConsent(value);
    banner.remove();
    loadAnalytics();
  }
  banner.querySelector('.analytics-consent__accept').addEventListener('click', () => saveChoice('granted'));
  banner.querySelector('.analytics-consent__decline').addEventListener('click', () => saveChoice('denied'));
  document.body.appendChild(banner);
}

const reset = document.querySelector('#reset-analytics-consent');
if (analyticsEnabled) {
  loadAnalytics();
  showConsentBanner();
  document.querySelectorAll('[data-whatsapp]').forEach((link) => {
    link.addEventListener('click', () => {
      if (getConsent() === 'granted') {
        window.gtag?.('event', 'generate_lead', {
          method: 'whatsapp',
          cta_location: link.dataset.whatsapp,
        });
      }
    });
  });
  reset?.addEventListener('click', () => {
    setConsent(null);
    showConsentBanner();
    document.querySelector('.analytics-consent__accept')?.focus();
  });
} else if (reset) {
  const message = document.createElement('p');
  message.textContent = 'As métricas estão desativadas nesta prévia.';
  reset.replaceWith(message);
}
