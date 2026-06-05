const YANDEX_METRIKA_ID = 109566853;
const YANDEX_METRIKA_SRC = `https://mc.yandex.ru/metrika/tag.js?id=${YANDEX_METRIKA_ID}`;

function initYandexMetrika() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const globalKey = '__plasmaInstrumentYandexMetrikaLoaded';
  if (window[globalKey]) {
    return;
  }

  window[globalKey] = true;

  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = 1 * new Date();

  if (!document.querySelector(`script[src="${YANDEX_METRIKA_SRC}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = YANDEX_METRIKA_SRC;
    document.head.appendChild(script);
  }

  window.ym(YANDEX_METRIKA_ID, 'init', {
    ssr: true,
    webvisor: true,
    clickmap: true,
    ecommerce: 'dataLayer',
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true,
  });
}

initYandexMetrika();