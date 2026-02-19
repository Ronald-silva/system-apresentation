/* ============================================
   MEDEIROS — APRESENTAÇÃO CINEMATOGRÁFICA
   Reveal.js + Contadores Animados
   ============================================ */

Reveal.initialize({
  hash: true,
  progress: true,
  controls: false,
  center: true,
  touch: true,
  transition: 'slide',
  transitionSpeed: 'default',
  backgroundTransition: 'fade',
  width: 960,
  height: 700,
  margin: 0.1,
  minScale: 0.2,
  maxScale: 1.5,
  scrollActivationWidth: null,
  autoAnimateEasing: 'ease-out',
  autoAnimateDuration: 0.8,
  autoAnimateUnmatched: false,
  plugins: [RevealNotes]
});

// Barra de navegação custom (rodapé centralizado)
Reveal.on('ready', function () {
  var counter = document.getElementById('nav-counter');
  var btnPrev = document.getElementById('nav-prev');
  var btnNext = document.getElementById('nav-next');

  function update() {
    var total = Reveal.getTotalSlides();
    var current = Reveal.getSlidePastCount() + 1;
    counter.textContent = current + ' / ' + total;
    btnPrev.disabled = (current === 1);
    btnNext.disabled = (current === total);
  }

  btnPrev.addEventListener('click', function () { Reveal.prev(); });
  btnNext.addEventListener('click', function () { Reveal.next(); });
  Reveal.on('slidechanged', update);
  update();
});

// Counter animation
function animateCounter(el) {
  var target = parseFloat(el.getAttribute('data-count-to'));
  var dec = parseInt(el.getAttribute('data-decimals') || '0');
  var pre = el.getAttribute('data-prefix') || '';
  var suf = el.getAttribute('data-suffix') || '';
  var dur = parseInt(el.getAttribute('data-duration') || '2000');
  if (el.dataset.animated === 'true') return;
  el.dataset.animated = 'true';
  var t0 = performance.now();
  function tick(now) {
    var p = Math.min((now - t0) / dur, 1);
    var e = 1 - Math.pow(1 - p, 3);
    el.textContent = pre + (target * e).toFixed(dec).replace('.', ',') + suf;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = pre + target.toFixed(dec).replace('.', ',') + suf;
  }
  requestAnimationFrame(tick);
}

function resetCounter(el) {
  el.dataset.animated = 'false';
  el.textContent = el.getAttribute('data-prefix') || '';
}

Reveal.on('slidechanged', function(e) {
  e.currentSlide.querySelectorAll('[data-count-to]').forEach(function(el) {
    setTimeout(function() { animateCounter(el); }, 300);
  });
  if (e.previousSlide) {
    e.previousSlide.querySelectorAll('[data-count-to]').forEach(resetCounter);
  }
});

Reveal.on('ready', function(e) {
  e.currentSlide.querySelectorAll('[data-count-to]').forEach(function(el) {
    setTimeout(function() { animateCounter(el); }, 500);
  });
});
