(function () {
  if (window.__wnLoaded) return;
  window.__wnLoaded = true;

  var END = new Date('2027-04-01T00:00:00'); // dal giorno di riapertura l'avviso non appare piu
  var KEY = 'wn-dismissed';
  if (new Date() >= END) return;
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}

  var T = {
    it: ['Noleggio sospeso per la stagione invernale',
         'Il noleggio di scooter e auto \u00e8 sospeso. Riapriremo il 1\u00b0 aprile. Grazie per la comprensione.',
         'Ho capito'],
    en: ['Rentals suspended for the winter season',
         'Scooter and car rentals are suspended. We will reopen on April 1st. Thank you for your understanding.',
         'Got it'],
    fr: ['Location suspendue pour la saison hivernale',
         'La location de scooters et de voitures est suspendue. Nous rouvrirons le 1er avril. Merci de votre compr\u00e9hension.',
         'Compris'],
    es: ['Alquiler suspendido durante la temporada de invierno',
         'El alquiler de scooters y coches est\u00e1 suspendido. Volveremos a abrir el 1 de abril. Gracias por su comprensi\u00f3n.',
         'Entendido'],
    de: ['Vermietung in der Wintersaison ausgesetzt',
         'Die Vermietung von Rollern und Autos ist ausgesetzt. Wir \u00f6ffnen am 1. April wieder. Vielen Dank f\u00fcr Ihr Verst\u00e4ndnis.',
         'Verstanden']
  };

  var m = location.pathname.match(/^\/(it|en|fr|es|de)(\/|$)/);
  var lang = m ? m[1] : (document.documentElement.lang || 'it').slice(0, 2).toLowerCase();
  var t = T[lang] || T.it;

  function init() {
    var prev = document.activeElement;

    var css = document.createElement('style');
    css.textContent =
      '.wn-overlay{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px;z-index:9999}' +
      '.wn-box{background:#fff;color:#222;max-width:440px;width:100%;border-radius:12px;padding:24px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.3)}' +
      '.wn-box h2{margin:0 0 12px;font-size:1.25rem}.wn-box p{margin:0 0 20px;line-height:1.5}' +
      '.wn-box button{padding:10px 28px;border:0;border-radius:8px;background:#222;color:#fff;font-size:1rem;cursor:pointer}';
    document.head.appendChild(css);

    var box = document.createElement('div');
    box.className = 'wn-overlay';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-labelledby', 'wn-title');
    box.setAttribute('aria-describedby', 'wn-text');
    box.innerHTML = '<div class="wn-box"><h2 id="wn-title"></h2><p id="wn-text"></p><button type="button"></button></div>';
    box.querySelector('h2').textContent = t[0];
    box.querySelector('p').textContent = t[1];
    var btn = box.querySelector('button');
    btn.textContent = t[2];

    function onKey(e) {
      if (e.key === 'Escape') { close(); }
      else if (e.key === 'Tab') { e.preventDefault(); btn.focus(); }
    }
    function close() {
      document.removeEventListener('keydown', onKey);
      box.remove();
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      try { if (prev && prev.focus) prev.focus(); } catch (e) {}
    }
    btn.addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(box);
    btn.focus();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();