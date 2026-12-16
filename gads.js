// Google Ads: count a tap on any WhatsApp link as a "WhatsApp chat tap" conversion.
(function () {
  var ID = 'AW-18561700624';
  var SEND_TO = 'AW-18561700624/IlS4CNOQzc0dEJCm9JJF';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/wa\.me|api\.whatsapp\.com|whatsapp:/i.test(h)) {
      window.gtag('event', 'conversion', { send_to: SEND_TO, value: 1.0, currency: 'INR', transport_type: 'beacon' });
    }
  }, true);
})();
