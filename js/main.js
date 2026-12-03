/* Simojoyo v2: catalogue, header, reveal, counters, lead form */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var WA = '6282342996240';
  function waLink(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }

  /* ---------- catalogue ---------- */
  var CATS = [
    { id: 'trailer', name: 'Trailer', img: ['cat-trailer.jpg'],
      desc: 'Flatbed dengan dek terbuka untuk berbagai muatan, dan skeleton dengan rangka terbuka untuk kontainer.',
      items: ['20 ft', '30 ft', '40 ft', 'Dropside', 'Box / Wingbox', 'Custom size'],
      dw: [['dw-skeleton.png', 'Top view / skeleton trailer'], ['dw-flatbed.png', 'Top view / flatbed trailer']] },
    { id: 'lowbed', name: 'Lowbed trailer', img: ['cat-lowbed.jpg'],
      desc: 'Dek rendah untuk mengangkut alat berat dan kendaraan berdimensi besar, dengan dolly atau bogie argonaut.',
      items: ['Dolly', 'Argonaut', 'Custom size'],
      dw: [['dw-lowbed-side.png', 'Side view / lowbed trailer'], ['dw-lowbed-top.png', 'Top view / lowbed trailer']] },
    { id: 'heavy', name: 'Heavy-duty vehicles', img: ['cat-heavy.jpg'],
      desc: 'Pengangkut material untuk tambang dan proyek: bak jungkit dan sistem pembuangan dari sisi bak.',
      items: ['Side dump single trailer', 'Side dump double trailer', 'Dump truck', 'Logging truck'],
      dw: [['dw-sidedump.png', 'Side view / side dump truck'], ['dw-dump.png', 'Side view / dump truck']] },
    { id: 'support', name: 'Supporting equipment', img: ['cat-support.jpg'],
      desc: 'Unit pendukung operasional lapangan: distribusi bahan bakar, penyiraman jalan, sampai bengkel pelumas berjalan.',
      items: ['Fuel truck', 'Water truck', 'Lube truck', 'Vacuum truck'],
      dw: [['dw-water.png', 'Side view / water truck'], ['dw-fuel.png', 'Side view / fuel truck']] },
    { id: 'small', name: 'Small & medium vehicles', img: ['cat-small.jpg', 'cat-small-2.jpg'],
      desc: 'Karoseri bak dan box dari besi atau aluminium, sampai kendaraan penumpang dan kendaraan khusus instansi.',
      items: ['Bak / box besi', 'Bak / box aluminium', 'Wingbox', 'Dump truck kecil', 'Microbus', 'Tangki', 'Blindvan', 'Compactor', 'Rantis', 'Dalmas', 'Kendaraan imigrasi'],
      dw: [['dw-box-besi.png', 'Side view / box besi'], ['dw-box-alu.png', 'Side view / box aluminium'], ['dw-bak-besi.png', 'Side view / bak besi'], ['dw-bak-alu.png', 'Side view / bak aluminium']] },
    { id: 'special', name: 'Special purpose vehicle', img: ['cat-special.jpg'],
      desc: 'Kendaraan dengan fungsi khusus: pemadaman kebakaran, layanan medis, angkut personel, dapur bergerak dan bodi berproteksi.',
      items: ['Pemadam kebakaran', 'Manhaul', 'Ambulance', 'Food truck', 'Armored truck'] },
    { id: 'equipment', name: 'Special equipment', img: ['cat-equipment.jpg'],
      desc: 'Peralatan industri dan tambang: penampung material, platform apung, attachment alat berat dan ramp muat.',
      items: ['Hopper', 'Ponton', 'Bucket', 'Grabber', 'Loading ramp'] }
  ];

  var tabs = document.getElementById('cat-tabs');
  var panel = document.getElementById('cat-panel');
  var select = document.getElementById('f-kat');

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* technical drawings: one slide each, swiped on touch (scroll snap) or stepped with the buttons */
  function drawingSlider(list) {
    var many = list.length > 1;
    return '<figure class="drawing" data-slides="' + list.length + '">' +
      '<div class="dw__track" tabindex="0" aria-label="Gambar teknis, ' + list.length + ' tampilan">' +
        list.map(function (d) { return '<div class="dw__slide"><img src="img/' + d[0] + '" alt="Gambar teknis ' + d[1].toLowerCase() + '" loading="lazy"></div>'; }).join('') +
      '</div>' +
      '<figcaption class="dw__bar">' +
        '<span class="mono dw__label" aria-live="polite">' + list[0][1] + '</span>' +
        (many ? '<span class="dw__nav">' +
          '<span class="dw__dots" aria-hidden="true">' + list.map(function (_, k) { return '<i' + (k ? '' : ' class="on"') + '></i>'; }).join('') + '</span>' +
          '<button type="button" class="dw__btn" data-dir="-1" aria-label="Gambar sebelumnya">←</button>' +
          '<button type="button" class="dw__btn" data-dir="1" aria-label="Gambar berikutnya">→</button>' +
        '</span>' : '') +
      '</figcaption></figure>';
  }

  function wireSlider(fig, list) {
    if (!fig || list.length < 2) return;
    var track = fig.querySelector('.dw__track'), label = fig.querySelector('.dw__label'), dots = fig.querySelectorAll('.dw__dots i'), cur = 0;
    function show(k) { cur = k; label.textContent = list[k][1]; dots.forEach(function (d, j) { d.classList.toggle('on', j === k); }); }
    track.addEventListener('scroll', function () { var k = Math.round(track.scrollLeft / track.clientWidth); if (k !== cur && list[k]) show(k); }, { passive: true });
    fig.querySelectorAll('.dw__btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = (cur + +b.dataset.dir + list.length) % list.length;
        track.scrollTo({ left: k * track.clientWidth, behavior: 'smooth' });
        show(k);
      });
    });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); fig.querySelector('.dw__btn[data-dir="' + (e.key === 'ArrowRight' ? 1 : -1) + '"]').click(); }
    });
  }

  function renderPanel(i) {
    var c = CATS[i];
    var imgs = c.img.map(function (src, k) {
      return '<img src="img/' + src + '" alt="Kolase unit ' + c.name.toLowerCase() + ' buatan Simojoyo' + (k ? ', bagian kedua' : '') + '"' + (k ? ' loading="lazy"' : '') + '>';
    }).join('');
    panel.innerHTML =
      '<div class="cat__media' + (c.img.length > 1 ? ' has-2' : '') + '">' +
        '<span class="mono">' + pad(i + 1) + ' / ' + pad(CATS.length) + (c.img.length > 1 ? ' · arahkan kursor untuk foto lain' : '') + '</span>' + imgs +
      '</div>' +
      '<div class="cat__body">' +
        '<div>' +
          '<h3>' + c.name + '</h3>' +
          '<p>' + c.desc + '</p>' +
          '<ul class="chips">' + c.items.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
          '<div class="cat__cta"><a class="btn btn--dark" target="_blank" rel="noopener" href="' +
            waLink('Halo Simojoyo, saya ingin menanyakan unit ' + c.name + '.') + '">' +
            '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>Tanya unit ' + c.name.toLowerCase() + '</a></div>' +
        '</div>' +
        (c.dw ? drawingSlider(c.dw) : '') +
      '</div>';
    if (c.dw) wireSlider(panel.querySelector('.drawing'), c.dw);
    panel.setAttribute('aria-labelledby', 'tab-' + c.id);
    panel.classList.remove('is-in'); void panel.offsetWidth; panel.classList.add('is-in');
  }

  function select_(i, focus) {
    Array.prototype.forEach.call(tabs.children, function (b, k) {
      var on = k === i;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
      if (on && window.matchMedia('(max-width: 1023px)').matches) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    });
    renderPanel(i);
  }

  if (tabs && panel) {
    CATS.forEach(function (c, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat__tab';
      b.id = 'tab-' + c.id;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', 'cat-panel');
      b.innerHTML = '<span class="mono">' + pad(i + 1) + '</span>' + c.name + '<small>' + c.items.length + ' tipe</small>';
      b.addEventListener('click', function () { select_(i); });
      tabs.appendChild(b);
      if (select) { var o = document.createElement('option'); o.textContent = c.name; select.appendChild(o); }
    });
    if (select) { var other = document.createElement('option'); other.textContent = 'Lainnya / belum tahu'; select.appendChild(other); }
    tabs.addEventListener('keydown', function (e) {
      var cur = Array.prototype.indexOf.call(tabs.children, document.activeElement);
      if (cur < 0) return;
      var n = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (cur + 1) % CATS.length;
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (cur - 1 + CATS.length) % CATS.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = CATS.length - 1;
      if (n !== null) { e.preventDefault(); select_(n, true); }
    });
    select_(0);
  }

  /* ---------- header + menu ---------- */
  var hdr = document.querySelector('.hdr');
  function onScroll() { hdr.classList.toggle('is-solid', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  function closeNav() { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Buka menu'); }
  burger.addEventListener('click', function () {
    var open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  /* ---------- reveal + counters ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fmt = new Intl.NumberFormat('id-ID');
  function count(el) {
    var end = +el.dataset.count, plain = el.hasAttribute('data-plain'), t0 = null, dur = 1400;
    var done = function () { el.textContent = plain ? String(end) : fmt.format(end); };
    if (reduce || document.hidden) return done();
    setTimeout(done, dur + 400);   /* lands on the true figure even when frames are throttled */
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur), ease = 1 - Math.pow(1 - p, 3);
      var v = plain ? Math.round(end - 30 + 30 * ease) : Math.round(end * ease);   /* a year counts up its last 30 */
      el.textContent = plain ? String(v) : fmt.format(v);
      if (p < 1) requestAnimationFrame(step); else el.textContent = plain ? String(end) : fmt.format(end);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        if (el.classList.contains('rv')) el.classList.add('in');
        if (el.dataset.count) count(el);
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });
    document.querySelectorAll('.rv, [data-count]').forEach(function (el, i) {
      if (el.classList.contains('rv')) el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
    /* safety net: whatever is already on screen shows within 1.5 s even if the observer or animation frames stall */
    setTimeout(function () {
      document.querySelectorAll('.rv:not(.in)').forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
      });
    }, 1500);
  } else {
    document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- lead form ---------- */
  var form = document.getElementById('lead-form');
  if (form) {
    var status = form.querySelector('.form__status');
    var button = form.querySelector('[type="submit"]');
    function setErr(input, on) {
      var e = input.parentNode.querySelector('.err');
      input.setAttribute('aria-invalid', on ? 'true' : 'false');
      if (e) { e.hidden = !on; if (!e.id) e.id = input.id + '-err'; input.setAttribute('aria-describedby', e.id); }
    }
    function check() {
      var bad = [];
      var nama = form.elements.nama, wa = form.elements.whatsapp, kat = form.elements.produk;
      var digits = wa.value.replace(/\D/g, '');
      [[nama, nama.value.trim().length < 2], [wa, digits.length < 9 || digits.length > 15], [kat, !kat.value]].forEach(function (p) {
        setErr(p[0], p[1]); if (p[1]) bad.push(p[0]);
      });
      return bad;
    }
    form.addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid') === 'true') setErr(e.target, false); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.className = 'form__status field--full';
      var bad = check();
      if (bad.length) { status.textContent = bad.length === 1 ? 'Ada 1 isian yang perlu dilengkapi.' : 'Ada ' + bad.length + ' isian yang perlu dilengkapi.'; bad[0].focus(); return; }
      var d = new FormData(form);
      var msg = 'Halo Simojoyo, saya ingin minta penawaran.\n' +
        'Nama: ' + d.get('nama') + '\nNomor WhatsApp: ' + d.get('whatsapp') +
        (d.get('perusahaan') ? '\nPerusahaan: ' + d.get('perusahaan') : '') +
        '\nKategori: ' + d.get('produk') + (d.get('kebutuhan') ? '\nKebutuhan: ' + d.get('kebutuhan') : '');
      var endpoint = (form.dataset.endpoint || '').trim();
      if (!endpoint) {
        status.textContent = 'Membuka WhatsApp dengan data Anda…';
        window.open(waLink(msg), '_blank', 'noopener');
        return;
      }
      button.disabled = true; status.textContent = 'Mengirim…';
      fetch(endpoint, { method: 'POST', body: d })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json().catch(function () { return { ok: true }; }); })
        .then(function (j) {
          if (j && j.ok === false) throw new Error(j.error || 'gagal');
          form.reset();
          status.classList.add('ok');
          status.textContent = 'Terima kasih, permintaan Anda sudah masuk. Tim sales kami akan menghubungi lewat WhatsApp.';
        })
        .catch(function () {
          status.innerHTML = 'Belum terkirim. <a href="' + waLink(msg) + '" target="_blank" rel="noopener">Kirim lewat WhatsApp</a> saja.';
        })
        .then(function () { button.disabled = false; });
    });
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
