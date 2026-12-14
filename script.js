/* Jonas Araújo — Psicólogo Clínico | APSIQUÊ
   Interações da réplica (conforme o comportamento observado no site ao vivo):
   menu mobile em painel azul, acordeões exclusivos, letreiros que pausam no clique,
   animações de entrada por rolagem, parallax e efeitos ligados à rolagem. */
(function () {
  document.documentElement.classList.add('js');

  /* ---------- Menu mobile: botão "+" abre/fecha o painel azul ---------- */
  var panel = document.getElementById('mobilePanel');
  var plus = document.getElementById('menuPlus');
  if (panel && plus) {
    plus.addEventListener('click', function () {
      var open = panel.hidden;
      panel.hidden = !open;
      plus.setAttribute('aria-expanded', open ? 'true' : 'false');
      plus.textContent = open ? '−' : '+';
    });
    panel.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        panel.hidden = true;
        plus.textContent = '+';
        plus.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Acordeões exclusivos (um aberto por vez; 1º do hero já aberto) ---------- */
  document.querySelectorAll('[data-accordion]').forEach(function (acc) {
    var items = acc.querySelectorAll('.acc-item');
    function setPanel(item, open) {
      var panelEl = item.querySelector('.acc-panel');
      var btn = item.querySelector('.acc-head button');
      var ind = item.querySelector('.acc-ind');
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (ind) ind.textContent = open ? '−' : '+';
      panelEl.style.maxHeight = open ? panelEl.scrollHeight + 'px' : '0px';
    }
    items.forEach(function (item) {
      var btn = item.querySelector('.acc-head button');
      if (item.classList.contains('is-open')) setPanel(item, true);
      else setPanel(item, false);
      btn.addEventListener('click', function () {
        var willOpen = !item.classList.contains('is-open');
        items.forEach(function (other) { setPanel(other, false); });
        if (willOpen) setPanel(item, true);
      });
    });
    window.addEventListener('resize', function () {
      items.forEach(function (item) {
        if (item.classList.contains('is-open')) {
          var p = item.querySelector('.acc-panel');
          p.style.maxHeight = p.scrollHeight + 'px';
        }
      });
    });
  });

  /* ---------- Letreiros: clicar pausa, clicar de novo retoma ---------- */
  document.querySelectorAll('.marquee').forEach(function (mq) {
    mq.addEventListener('click', function () { mq.classList.toggle('paused'); });
  });

  /* ---------- Animações de entrada por rolagem ---------- */
  var animated = document.querySelectorAll(
    '.anim-fadeblur, .anim-float, .anim-expand, .anim-flip, .anim-bounce, .anim-slideL, .anim-slideR, .funciona-symbol'
  );
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    animated.forEach(function (el) { io.observe(el); });
  } else {
    animated.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Efeitos ligados à rolagem (parallax, círculo que sobe, pilares) ---------- */
  var rise = document.querySelector('.rise-circle');
  var sobrePortrait = document.querySelector('.sobre-portrait');
  var sobreRoomImg = document.querySelector('.sobre-room img');
  var mosaicImgs = document.querySelectorAll('.mosaic img');
  var pillars = document.querySelectorAll('.pillar');
  var ticking = false;

  function progress(el, vh) {
    var r = el.getBoundingClientRect();
    var p = (vh - r.top) / (vh + r.height);
    return Math.max(0, Math.min(1, p));
  }
  function onScroll() {
    var vh = window.innerHeight;
    if (rise) {
      var p1 = progress(rise, vh);
      rise.style.transform = 'translateY(' + (70 - p1 * 150) + 'px)';
      rise.style.opacity = String(1 - Math.max(0, (p1 - 0.62) / 0.38));
    }
    if (sobrePortrait) {
      var p2 = progress(sobrePortrait, vh);
      sobrePortrait.style.transform = 'translateY(' + ((0.5 - p2) * 56) + 'px)';
    }
    if (sobreRoomImg) {
      var p3 = progress(sobreRoomImg, vh);
      sobreRoomImg.style.transform = 'scale(1.12) translateY(' + ((0.5 - p3) * 26) + 'px)';
    }
    mosaicImgs.forEach(function (img, i) {
      var p = progress(img, vh);
      var amp = 10 + (i % 3) * 7; /* ritmos diferentes por foto */
      img.style.transform = 'translateY(' + ((0.5 - p) * amp) + 'px)';
    });
    pillars.forEach(function (card, i) {
      var p = progress(card, vh);
      var dir = i === 1 ? -1 : 1;
      card.style.transform = 'translateX(' + ((0.5 - p) * 34 * dir) + 'px)';
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
})();
