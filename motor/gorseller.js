/* Düşünce Atlası — veriyle çalışan genel görsel araçlar.
   Her araç (v, kap) alır: v = bölüm dosyasındaki veri, kap = doldurulacak kutu. */
(function (A) {
  'use strict';
  var G = A.gorsel, S = A.satir, M = A.metin;
  var turAd = { siyaset: 'Siyaset', ekonomi: 'Ekonomi', cografya: 'Coğrafya', toplum: 'Toplum', teknik: 'Teknik', inanc: 'İnanç', bilim: 'Bilim', dusunce: 'Düşünce', etki: 'Etki' };

  function dugmeler(kap, adlar, sec, ilk, etiket) {
    var d = document.createElement('div'); d.className = 'secenekler'; d.setAttribute('role', 'group'); if (etiket) d.setAttribute('aria-label', etiket);
    adlar.forEach(function (a, i) {
      var b = document.createElement('button'); b.type = 'button'; b.innerHTML = a; b.setAttribute('aria-pressed', i === ilk);
      b.addEventListener('click', function () { [].forEach.call(d.children, function (c, j) { c.setAttribute('aria-pressed', j === i); }); sec(i); });
      d.appendChild(b);
    });
    kap.appendChild(d); return d;
  }
  A.dugmeler = dugmeler;

  /* Neden-sonuç zinciri */
  G.akis = function (v, kap) {
    kap.innerHTML = '<ol class="akis">' + v.adimlar.map(function (a) {
      return '<li class="tur-' + a.tur + '"><span class="tur">' + turAd[a.tur] + '</span><strong>' + S(a.b) + '</strong><p>' + S(a.m) + '</p></li>';
    }).join('') + '</ol>';
  };

  /* Tablo */
  G.tablo = function (v, kap) {
    kap.innerHTML = '<div class="tablo-kap" tabindex="0" role="region" aria-label="' + A.kacis(A.duz(v.baslik || 'Tablo')) + '"><table><thead><tr>' + v.basliklar.map(function (b) { return '<th scope="col">' + S(b) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      v.satirlar.map(function (r) { return '<tr>' + r.map(function (h, i) { return i ? '<td data-b="' + A.kacis(A.duz(v.basliklar[i])) + '">' + S(h) + '</td>' : '<th scope="row">' + S(h) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  };

  /* Seçince değişen pano */
  G.secici = function (v, kap) {
    var p = document.createElement('div'); p.className = 'pano'; p.setAttribute('aria-live', 'polite');
    dugmeler(kap, v.secenekler.map(function (s) { return S(s.ad); }), goster, 0, A.duz(v.baslik));
    kap.appendChild(p); p.classList.add('yigili');
    /* Bütün panolar aynı hücrede durur; seçim değişince sayfa zıplamaz */
    p.innerHTML = v.secenekler.map(function (s) { return '<div class="adim-sayfa">' + (s.b ? '<h4>' + S(s.b) + '</h4>' : '') + M(s.m) + '</div>'; }).join('');
    function goster(i) { [].forEach.call(p.children, function (c, j) { c.classList.toggle('acik', j === i); c.setAttribute('aria-hidden', j !== i); c.inert = j !== i; }); }
    goster(0);
  };

  /* Adım adım ilerleyen anlatı; isteğe bağlı sahne çizimi */
  G.adim = function (v, kap) {
    var i = 0, n = v.adimlar.length, sahne = v.sahne && A.sahneler[v.sahne];
    kap.innerHTML = '<div class="adim' + (sahne ? ' sahneli' : '') + '">' + (sahne ? '<div class="sahne">' + sahne.ciz() + '</div>' : '') +
      '<div class="adim-yazi"><div class="adim-ic" aria-live="polite"></div><div class="adim-alt"><button type="button" class="geri">Geri</button><span class="noktacik" aria-hidden="true">' + v.adimlar.map(function () { return '<i></i>'; }).join('') + '</span><button type="button" class="ileri">İleri</button></div></div></div>';
    var y = kap.querySelector('.adim-ic'), g = kap.querySelector('.geri'), l = kap.querySelector('.ileri'), ns = kap.querySelectorAll('.noktacik i'), sh = kap.querySelector('.sahne');
    /* Metin kutusunun yüksekliği en uzun adıma göre sabitlenir; düğmeler yerinden oynamaz */
    y.innerHTML = v.adimlar.map(function (a) { return '<div class="adim-sayfa"><h4>' + S(a.b) + '</h4>' + M(a.m) + '</div>'; }).join('');
    function git(k) {
      i = Math.max(0, Math.min(n - 1, k));
      [].forEach.call(y.children, function (c, j) { c.classList.toggle('acik', j === i); c.setAttribute('aria-hidden', j !== i); c.inert = j !== i; });
      [].forEach.call(ns, function (c, j) { c.classList.toggle('acik', j === i); });
      g.disabled = i === 0; l.disabled = i === n - 1;
      if (sh) { sh.dataset.adim = i; if (sahne.adim) sahne.adim(sh, i); }
    }
    g.addEventListener('click', function () { git(i - 1); }); l.addEventListener('click', function () { git(i + 1); });
    git(0);
  };

  /* Soru × taraf: aynı soruyu herkese sor */
  G.senaryo = function (v, kap) {
    var d = document.createElement('div'); d.className = 'yanitlar'; d.setAttribute('aria-live', 'polite');
    dugmeler(kap, v.sorular.map(function (s) { return S(s.ad || s); }), goster, 0, 'Durum seç');
    kap.appendChild(d);
    function goster(i) {
      d.innerHTML = (v.sorular[i].m ? '<p class="durum">' + S(v.sorular[i].m) + '</p>' : '') + '<div class="yanit-ag" style="--n:' + v.taraflar.length + '">' + v.taraflar.map(function (t, j) {
        return '<div class="yanit"><h4>' + S(t.ad || t) + '</h4><p>' + S(v.cevap[i][j]) + '</p></div>'; }).join('') + '</div>';
    }
    goster(0);
  };

  /* Yan yana iki (ya da üç) görüş */
  G.karsi = function (v, kap) {
    kap.innerHTML = '<div class="karsi" style="--n:' + v.taraflar.length + '">' + v.taraflar.map(function (t) {
      return '<div class="taraf"><h4>' + S(t.ad) + '</h4>' + (t.alt ? '<p class="taraf-alt">' + S(t.alt) + '</p>' : '') + '<ul>' + t.m.map(function (x) { return '<li>' + S(x) + '</li>'; }).join('') + '</ul></div>';
    }).join('') + '</div>';
  };

  /* Sınıflandırma alıştırması */
  G.siniflandir = function (v, kap) {
    var dogru = 0, kalan = v.ogeler.length;
    kap.innerHTML = '<ul class="siniflar">' + v.ogeler.map(function (o, i) {
      return '<li data-i="' + i + '"><p>' + S(o.m) + '</p><div class="secenekler">' + v.kutular.map(function (k, j) { return '<button type="button" data-k="' + j + '">' + S(k) + '</button>'; }).join('') + '</div><p class="aciklama" aria-live="polite"></p></li>';
    }).join('') + '</ul><p class="sayac" aria-live="polite"></p>';
    kap.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-k]'); if (!b) return;
      var li = b.closest('li'), o = v.ogeler[+li.dataset.i], ok = +b.dataset.k === o.k;
      if (li.classList.contains('bitti')) return;
      li.classList.add('bitti', ok ? 'dogru' : 'yanlis');
      [].forEach.call(li.querySelectorAll('button'), function (x) { x.disabled = true; if (+x.dataset.k === o.k) x.classList.add('isabet'); });
      li.querySelector('.aciklama').innerHTML = (ok ? 'Doğru. ' : 'Tam değil. ') + S(o.a);
      if (ok) dogru++; kalan--;
      if (!kalan) kap.querySelector('.sayac').textContent = v.ogeler.length + ' örnekten ' + dogru + ' tanesini doğru yerleştirdin.';
    });
  };

  /* Döngü: çember üzerinde duraklar */
  G.dongu = function (v, kap) {
    var n = v.ogeler.length;
    kap.innerHTML = '<div class="dongu"><div class="cember"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="76"/>' + v.ogeler.map(function (_, i) {
      var a = (i + 0.5) / n * 2 * Math.PI - Math.PI / 2, X = 100 + 76 * Math.cos(a), Y = 100 + 76 * Math.sin(a), d = a * 180 / Math.PI + 90;
      return '<path d="M-4-4.5 4 0-4 4.5Z" transform="translate(' + X.toFixed(1) + ' ' + Y.toFixed(1) + ') rotate(' + d.toFixed(1) + ')"/>'; }).join('') + '</svg><p class="merkez">' + S(v.merkez || '') + '</p>' +
      v.ogeler.map(function (o, i) { var a = i / n * 2 * Math.PI - Math.PI / 2; return '<button type="button" data-i="' + i + '" style="left:' + (50 + 38 * Math.cos(a)).toFixed(2) + '%;top:' + (50 + 38 * Math.sin(a)).toFixed(2) + '%">' + S(o.k || o.b) + '</button>'; }).join('') +
      '</div><div class="pano" aria-live="polite"></div></div>';
    var p = kap.querySelector('.pano'), bs = kap.querySelectorAll('.cember button');
    function git(i) { [].forEach.call(bs, function (b, j) { b.setAttribute('aria-pressed', i === j); }); p.innerHTML = '<h4>' + S(v.ogeler[i].b) + '</h4>' + M(v.ogeler[i].m) + '<button type="button" class="ileri">Sonraki durak</button>'; p.querySelector('.ileri').addEventListener('click', function () { git((i + 1) % n); }); }
    [].forEach.call(bs, function (b, i) { b.addEventListener('click', function () { git(i); }); });
    git(0);
  };

  /* Tek eksen üzerinde konumlar */
  G.eksen = function (v, kap) {
    kap.innerHTML = '<div class="eksen"><div class="uc"><span>' + S(v.sol) + '</span><span>' + S(v.sag) + '</span></div><div class="cubuk">' + v.ogeler.map(function (o, i) {
      return '<button type="button" data-i="' + i + '" style="left:' + o.x + '%;--k:' + (i % 2) + '"><span>' + S(o.ad) + '</span></button>'; }).join('') + '</div><div class="pano" aria-live="polite"></div></div>';
    var p = kap.querySelector('.pano'), bs = kap.querySelectorAll('.cubuk button');
    function git(i) { [].forEach.call(bs, function (b, j) { b.setAttribute('aria-pressed', i === j); }); p.innerHTML = '<h4>' + S(v.ogeler[i].ad) + '</h4><p>' + S(v.ogeler[i].m) + '</p>'; }
    [].forEach.call(bs, function (b, i) { b.addEventListener('click', function () { git(i); }); });
    git(v.ilk || 0);
  };

  /* Katmanlar: üstten alta dizilen, genişliği değişen kuşaklar */
  G.katman = function (v, kap) {
    var n = v.katmanlar.length;
    kap.innerHTML = '<div class="katman"><div class="kusaklar">' + v.katmanlar.map(function (k, i) {
      var g = v.bicim === 'piramit' ? 46 + 54 * i / (n - 1) : v.bicim === 'huni' ? 100 - 54 * i / (n - 1) : 100;
      return '<button type="button" style="width:' + g + '%;--d:' + (n > 1 ? i / (n - 1) : 0) + '">' + S(k.b) + '</button>'; }).join('') + '</div><div class="pano" aria-live="polite"></div></div>';
    var p = kap.querySelector('.pano'), bs = kap.querySelectorAll('.kusaklar button');
    function git(i) { [].forEach.call(bs, function (b, j) { b.setAttribute('aria-pressed', i === j); }); p.innerHTML = '<h4>' + S(v.katmanlar[i].b) + '</h4>' + M(v.katmanlar[i].m); }
    [].forEach.call(bs, function (b, i) { b.addEventListener('click', function () { git(i); }); });
    git(0);
  };

  /* Dallanan söyleşi / karar ağacı */
  G.dallan = function (v, kap) {
    var iz = [];
    kap.innerHTML = '<div class="dallan"><ol class="gecmis"></ol><div class="simdi" aria-live="polite"></div></div>';
    var izk = kap.querySelector(".gecmis"), s = kap.querySelector('.simdi');
    function git(id) {
      var d = v.d[id];
      izk.innerHTML = iz.map(function (x) { return '<li><span>' + S(x.s) + '</span><strong>' + S(x.c) + '</strong></li>'; }).join('');
      s.className = 'simdi' + (d.son ? ' son' : '');
      s.innerHTML = (d.b ? '<h4>' + S(d.b) + '</h4>' : '') + M(d.s) + '<div class="secenekler">' + (d.c || []).map(function (c, i) { return '<button type="button" data-i="' + i + '">' + S(c[0]) + '</button>'; }).join('') + (iz.length ? '<button type="button" class="bas">Baştan başla</button>' : '') + '</div>';
      [].forEach.call(s.querySelectorAll('[data-i]'), function (b) { b.addEventListener('click', function () { var c = d.c[+b.dataset.i]; iz.push({ s: d.kisa || d.s, c: c[0] }); git(c[1]); }); });
      var bs = s.querySelector('.bas'); if (bs) bs.addEventListener('click', function () { iz = []; git(v.bas); });
    }
    git(v.bas);
  };

  /* Yatay çubuklar */
  G.cubuk = function (v, kap) {
    var enb = v.enb || Math.max.apply(null, v.ogeler.map(function (o) { return o.d; }));
    kap.innerHTML = '<ul class="cubuklar">' + v.ogeler.map(function (o) { return '<li><span class="ad">' + S(o.ad) + '</span><span class="kol"><i style="width:' + (o.d / enb * 100) + '%"></i></span><span class="deger">' + S(o.y || String(o.d)) + '</span></li>'; }).join('') + '</ul>';
  };

  /* Kavram haritası: HTML düğümler + ölçülerek çizilen SVG çizgiler */
  G.kavram = function (v, kap) {
    kap.innerHTML = '<div class="kavram" style="--s:' + (v.sutun || 3) + '"><svg aria-hidden="true"></svg>' + v.dugumler.map(function (d) {
      return '<div class="dugum' + (d.vurgu ? ' vurgu' : '') + '" data-id="' + d.id + '" style="grid-column:' + d.c + (d.en ? ' / span ' + d.en : '') + ';grid-row:' + d.r + '"><strong>' + S(d.b) + '</strong>' + (d.m ? '<span>' + S(d.m) + '</span>' : '') + '</div>'; }).join('') + '</div>';
    var k = kap.firstElementChild, svg = k.querySelector('svg');
    function ciz() {
      var kr = k.getBoundingClientRect(); if (!kr.width) return;
      svg.setAttribute('viewBox', '0 0 ' + kr.width + ' ' + kr.height); var h = '';
      v.baglar.forEach(function (b) {
        var p = k.querySelector('[data-id="' + b[0] + '"]').getBoundingClientRect(), q = k.querySelector('[data-id="' + b[1] + '"]').getBoundingClientRect();
        var px = p.left + p.width / 2 - kr.left, py = p.top + p.height / 2 - kr.top, qx = q.left + q.width / 2 - kr.left, qy = q.top + q.height / 2 - kr.top;
        var u = function (r, ax, ay, bx, by) { var dx = bx - ax, dy = by - ay, sx = dx ? (r.width / 2 + 3) / Math.abs(dx) : 9, sy = dy ? (r.height / 2 + 3) / Math.abs(dy) : 9, s = Math.min(sx, sy, 1); return [ax + dx * s, ay + dy * s]; };
        var a = u(p, px, py, qx, qy), z = u(q, qx, qy, px, py), ac = Math.atan2(z[1] - a[1], z[0] - a[0]);
        var c = function (o) { return (z[0] - 9 * Math.cos(ac + o)).toFixed(1) + ' ' + (z[1] - 9 * Math.sin(ac + o)).toFixed(1); };
        h += '<path class="' + (b[2] === 'karsi' ? 'karsi-cizgi' : '') + '" d="M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + z[0].toFixed(1) + ' ' + z[1].toFixed(1) + '"/><path class="ok" d="M' + z[0].toFixed(1) + ' ' + z[1].toFixed(1) + 'L' + c(0.45) + 'L' + c(-0.45) + 'Z"/>';
      });
      svg.innerHTML = h;
    }
    if (window.ResizeObserver) { var ro = new ResizeObserver(ciz); ro.observe(k); A.temizlik.push(function () { ro.disconnect(); }); } else setTimeout(ciz, 0);
  };

  /* Harita: şehirler ve adım adım açılan yollar */
  G.harita = function (v, kap) {
    var h = document.createElement('div'), p = document.createElement('div'); p.className = 'pano'; p.setAttribute('aria-live', 'polite');
    kap.appendChild(h); kap.appendChild(p);
    var bag = v.zincir ? v.sehirler.slice(1).map(function (_, i) { return [i, i + 1]; }) : v.yollar;
    function git(i) {
      var s = v.sehirler[i]; api.vurgula(v.zincir ? v.sehirler.map(function (_, j) { return j; }).slice(0, i + 1) : [i]);
      p.innerHTML = '<h4>' + S(s.b || s.ad) + '</h4>' + M(s.m) + (v.zincir ? '<button type="button" class="ileri">' + (i < v.sehirler.length - 1 ? 'Sonraki durak' : 'Başa dön') + '</button>' : '');
      if (v.zincir) p.querySelector('.ileri').addEventListener('click', function () { git((i + 1) % v.sehirler.length); });
    }
    var api = A.haritaCiz(h, { gorunum: v.gorunum, sehirler: v.sehirler, yollar: bag, tikla: git });
    if (v.zincir) h.classList.add('zincirli');
    git(0);
  };

  /* Bölüm sonu: kendini yokla */
  G.yokla = function (v, kap) {
    kap.innerHTML = '<ol class="yokla">' + v.map(function (q, i) {
      return '<li data-i="' + i + '"><p>' + S(q.s) + '</p><div class="siklar">' + q.c.map(function (c, j) { return '<button type="button" data-k="' + j + '">' + S(c) + '</button>'; }).join('') + '</div><p class="aciklama" aria-live="polite"></p></li>'; }).join('') + '</ol>';
    kap.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-k]'); if (!b) return;
      var li = b.closest('li'), q = v[+li.dataset.i], ok = +b.dataset.k === q.d;
      b.classList.add(ok ? 'isabet' : 'iska');
      li.querySelector('.aciklama').innerHTML = ok ? S(q.a) : 'Bu değil. ' + (q.y && q.y[+b.dataset.k] ? S(q.y[+b.dataset.k]) + ' ' : '') + 'Bir daha dene.';
      if (ok) [].forEach.call(li.querySelectorAll('button'), function (x) { x.disabled = true; }); else b.disabled = true;
    });
  };
})(ATLAS);
