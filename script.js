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

  /* ---------- Efeitos ligados à rolagem (rodada de fidelidade) ---------- */
  var header = document.querySelector('.site-header');
  var rise = document.querySelector('.rise-circle');
  var quoteSection = document.querySelector('.quote-section');
  var quoteBgB = document.querySelector('.quote-bg-b');
  var qc1 = document.querySelector('.qc-1');
  var qc2 = document.querySelector('.qc-2');
  var qc3 = document.querySelector('.qc-3');
  var sobrePortrait = document.querySelector('.sobre-portrait');
  var sobreRoomImg = document.querySelector('.sobre-room img');
  var mosaicImgs = document.querySelectorAll('.mosaic img');
  var pillars = document.querySelectorAll('.pillar');
  var funcionaPin = document.querySelector('.funciona-pin');
  var trackL = document.querySelector('.fstrip-left .fstrip-track');
  var trackC = document.querySelector('.fstrip-center .fstrip-track');
  var trackR = document.querySelector('.fstrip-right .fstrip-track');
  var pilaresPin = document.querySelector('.pilares-pin');
  var pilarCards = document.querySelectorAll('.pilar-card');
  var ticking = false;

  function clamp01(x) { return Math.max(0, Math.min(1, x)); }
  function smooth(x) { x = clamp01(x); return x * x * (3 - 2 * x); }
  function seg(p, a, b) { return smooth((p - a) / (b - a)); }
  function pinProgress(el, vh) {
    var r = el.getBoundingClientRect();
    var total = r.height - vh;
    if (total <= 0) return 0;
    return clamp01(-r.top / total);
  }
  function progress(el, vh) {
    var r = el.getBoundingClientRect();
    return clamp01((vh - r.top) / (vh + r.height));
  }
  function setTrack(track, off) {
    if (track) track.style.transform = 'translateY(' + (-off * 25) + '%)';
  }
  function onScroll() {
    var vh = window.innerHeight;
    var vw = window.innerWidth;
    if (header) header.classList.toggle('scrolled', window.scrollY > 40);
    if (rise) {
      var rr = rise.getBoundingClientRect();
      var centre = rr.top + rr.height / 2;
      rise.style.opacity = String(clamp01((centre - vh * 0.30) / (vh * 0.22)));
    }
    if (quoteSection && qc1 && qc2 && qc3) {
      var qp = pinProgress(quoteSection, vh);
      if (quoteBgB) quoteBgB.style.opacity = String(qp);
      var spread = 1 - smooth(qp);
      var ux = vw / 100, uy = vh / 100;
      qc1.style.transform = 'translate(calc(-50% + ' + (26 * spread * ux) + 'px), calc(-50% + ' + (16 * spread * uy) + 'px))';
      qc2.style.transform = 'translate(calc(-50% + ' + (-30 * spread * ux) + 'px), calc(-50% + ' + (-4 * spread * uy) + 'px))';
      qc3.style.transform = 'translate(calc(-50% + ' + (6 * spread * ux) + 'px), calc(-50% + ' + (30 * spread * uy) + 'px))';
    }
    if (funcionaPin && trackC) {
      var fp = pinProgress(funcionaPin, vh);
      var offC = seg(fp, 0.08, 0.24) + seg(fp, 0.36, 0.52) + seg(fp, 0.78, 0.94);
      var offS = seg(fp, 0.22, 0.38) + seg(fp, 0.52, 0.68) + seg(fp, 0.72, 0.88);
      setTrack(trackL, offS);
      setTrack(trackC, offC);
      setTrack(trackR, offS);
    }
    if (pilaresPin && pilarCards.length) {
      var pp = pinProgress(pilaresPin, vh);
      pilarCards.forEach(function (card, i) {
        var local = clamp01((pp - (0.06 + i * 0.20)) / 0.30);
        var e = 1 - Math.pow(1 - local, 3);
        var x = (1 - e) * 55, y = (1 - e) * 34;
        card.style.transform = 'translate(' + x + 'vw,' + y + 'vh)';
      });
    }
    if (sobrePortrait && sobrePortrait.closest('.sobre-photo')) {
      var p2 = progress(sobrePortrait, vh);
      sobrePortrait.style.transform = 'translate(-50%, calc(-50% + ' + ((0.5 - p2) * 40) + 'px))';
    } else if (sobrePortrait) {
      var p2b = progress(sobrePortrait, vh);
      sobrePortrait.style.transform = 'translateY(' + ((0.5 - p2b) * 56) + 'px)';
    }
    if (sobreRoomImg) {
      var p3 = progress(sobreRoomImg, vh);
      sobreRoomImg.style.transform = 'scale(1.12) translateY(' + ((0.5 - p3) * 22) + 'px)';
    }
    mosaicImgs.forEach(function (img, i) {
      var p = progress(img, vh);
      var amp = 10 + (i % 3) * 7;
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
