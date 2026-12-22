// Google Ads: count taps on WhatsApp, Call and Book Now links as conversions.
// A link type with an empty send_to is not counted.
(function () {
  var ID = 'AW-18561700624';
  var ACTIONS = [
    { match: /wa\.me|api\.whatsapp\.com|whatsapp:/i, sendTo: 'AW-18561700624/IlS4CNOQzc0dEJCm9JJF' }, // WhatsApp chat tap
    { match: /^tel:/i, sendTo: '' }, // Call tap: paste send_to from Google Ads
    { match: /be\.aiosell\.com/i, sendTo: '' } // Book Now tap: paste send_to from Google Ads
  ];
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
    for (var i = 0; i < ACTIONS.length; i++) {
      if (!ACTIONS[i].match.test(h)) continue;
      if (ACTIONS[i].sendTo) {
        window.gtag('event', 'conversion', { send_to: ACTIONS[i].sendTo, value: 1.0, currency: 'INR', transport_type: 'beacon' });
      }
      return;
    }
  }, true);
})();
