/* Cais Odontologia: consentimento LGPD + Google Consent Mode v2 */
(function () {
  var KEY = 'cais_consent';
  var bar = document.getElementById('consent-bar');
  var GRANTED = { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' };
  var DENIED = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' };

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function showBar() { if (bar) { bar.classList.remove('hidden'); document.body.classList.add('consent-open'); } }
  function hideBar() { if (bar) { bar.classList.add('hidden'); document.body.classList.remove('consent-open'); } }

  /* Mapas do Google só carregam com consentimento (data-map-src) */
  function loadMaps() {
    document.querySelectorAll('[data-map-src]').forEach(function (box) {
      var src = box.getAttribute('data-map-src');
      if (!src || box.querySelector('iframe')) return;
      box.innerHTML = '<iframe src="' + src + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa da Cais Odontologia"></iframe>';
    });
  }

  if (!getChoice()) showBar();
  if (getChoice() === 'granted') loadMaps();

  var accept = document.getElementById('consent-accept');
  var reject = document.getElementById('consent-reject');
  if (accept) accept.addEventListener('click', function () {
    setChoice('granted'); gtag('consent', 'update', GRANTED); loadMaps(); hideBar();
  });
  if (reject) reject.addEventListener('click', function () {
    setChoice('denied'); gtag('consent', 'update', DENIED); hideBar();
  });

  /* "Gerenciar cookies" reabre a barra */
  document.querySelectorAll('[data-manage-cookies]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); showBar(); if (accept) accept.focus(); });
  });
})();
