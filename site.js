/* Find In Files – web: krátký náhled videa na úvodu (▶ přehraje celé video z YouTube) a zvětšení snímků obrazovky. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------ náhled videa
  var hs = document.querySelector('.hgal .hs');
  if (hs) {
    var v = hs.querySelector('video');
    var started = false;
    function play() {
      if (!started) { v.preload = 'auto'; v.src = v.getAttribute('data-src'); started = true; }
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    }
    if (!reduce) {
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { if (es[0].isIntersecting) play(); else v.pause(); }, {threshold: 0.25}).observe(hs);
      } else play();
    }

    // ▶ = celé video přes celou obrazovku (YouTube)
    function openFull() {
      var yt = hs.getAttribute('data-yt');
      v.pause();
      var lb = document.createElement('div'); lb.className = 'hlb';
      var x = document.createElement('button'); x.className = 'hlbx'; x.setAttribute('aria-label', 'Close'); x.textContent = '×';
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + yt + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
      f.allow = 'autoplay; fullscreen; picture-in-picture'; f.setAttribute('allowfullscreen', '');
      lb.appendChild(f); lb.appendChild(x); document.body.appendChild(lb);
      function close() {
        lb.remove(); document.removeEventListener('keydown', esc);
        if (!reduce) play();
      }
      function esc(e) { if (e.key === 'Escape') close(); }
      x.onclick = close; lb.onclick = function (e) { if (e.target === lb) close(); };
      document.addEventListener('keydown', esc);
    }
    [].forEach.call(document.querySelectorAll('.hplay, .vplay'), function (b) { b.onclick = openFull; });
  }

  // ------------------------------------------------------------ zvětšení snímku
  [].forEach.call(document.querySelectorAll('.shot img'), function (img) {
    img.onclick = function () {
      var z = document.createElement('div'); z.className = 'zoom';
      var i = document.createElement('img'); i.src = img.src; i.alt = '';
      z.appendChild(i); document.body.appendChild(z);
      function close() { z.remove(); document.removeEventListener('keydown', esc); }
      function esc(e) { if (e.key === 'Escape') close(); }
      z.onclick = close; document.addEventListener('keydown', esc);
    };
  });
})();
