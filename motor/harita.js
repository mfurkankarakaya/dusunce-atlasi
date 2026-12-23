/* Düşünce Atlası — çevrimdışı harita. Kara çizimi SVG, etiketler HTML: yazılar her boyutta okunur kalır. */
(function (A) {
  'use strict';
  var K = A.harita.oran;
  var x = function (lon) { return lon * K * 10; }, y = function (lat) { return -lat * 10; };

  /* Hazır görünümler: [batı, güney, doğu, kuzey] */
  A.gorunumler = {
    dunya: [-128, -36, 150, 68], eski: [-14, 4, 128, 62], akdeniz: [-8, 28, 48, 49], ege: [18.5, 34.5, 31, 41.6],
    avrupa: [-12, 35, 32, 61], islam: [-10, 18, 74, 46], asya: [58, 5, 128, 46], osmanli: [15, 32, 50, 48], atlantik: [-100, 22, 32, 62]
  };
  function kutu(g) {
    var v = typeof g === 'string' ? A.gorunumler[g] : g;
    return [x(v[0]), y(v[3]), x(v[2]) - x(v[0]), y(v[1]) - y(v[3])];
  }
  function enlemBoylam(b) {
    var adim = b[2] > 1200 ? 20 : b[2] > 500 ? 10 : b[2] > 200 ? 5 : 2, d = '', i;
    for (i = -180; i <= 180; i += adim) d += 'M' + x(i).toFixed(1) + ' ' + b[1] + 'v' + b[3];
    for (i = -60; i <= 80; i += adim) d += 'M' + b[0] + ' ' + y(i) + 'h' + b[2];
    return d;
  }

  /* Görünüm ayrıntılı bölgenin içindeyse ince kıyı çizgisi kullanılır */
  function karaCizimi(g) {
    var v = typeof g === 'string' ? A.gorunumler[g] : g, k = A.harita.ayrintiKutu;
    var ic = v[0] >= k[0] && v[1] >= k[1] && v[2] <= k[2] && v[3] <= k[3];
    return { d: ic ? A.harita.ayrinti : A.harita.kara, o: ic ? 0.1 : 1 };
  }

  /* o: { gorunum, sehirler:[{ad,lat,lon,yon,not,buyuk,sonuk}], yollar:[[i,j],...], tikla(i) } */
  A.haritaCiz = function (kap, o) {
    var b = kutu(o.gorunum || 'eski'), kr = karaCizimi(o.gorunum || 'eski');
    kap.classList.add('harita');
    kap.innerHTML = '<div class="harita-ic" style="aspect-ratio:' + b[2].toFixed(1) + '/' + b[3].toFixed(1) + '"><svg viewBox="' + b.map(function (n) { return n.toFixed(1); }).join(' ') + '" aria-hidden="true" preserveAspectRatio="none"><path class="ag" vector-effect="non-scaling-stroke" d="' + enlemBoylam(b) + '"/><path class="kara" vector-effect="non-scaling-stroke" transform="scale(' + kr.o + ')" d="' + kr.d + '"/><g class="yollar"></g></svg><div class="noktalar"></div></div>';
    var ic = kap.firstElementChild, nk = ic.querySelector('.noktalar'), yg = ic.querySelector('.yollar');
    var api = {
      kap: kap,
      sehirler: function (liste, yollar) {
        nk.innerHTML = ''; yg.innerHTML = '';
        liste.forEach(function (s, i) {
          var l = (x(s.lon) - b[0]) / b[2] * 100, t = (y(s.lat) - b[1]) / b[3] * 100;
          if (l < 0 || l > 100 || t < 0 || t > 100) return;
          var e = document.createElement(o.tikla ? 'button' : 'span');
          if (o.tikla) { e.type = 'button'; e.addEventListener('click', function () { o.tikla(i, s); }); }
          e.className = 'nokta yon-' + (s.yon || 'sag') + (s.buyuk ? ' buyuk' : '') + (s.sonuk ? ' sonuk' : '');
          e.style.left = l + '%'; e.style.top = t + '%';
          e.dataset.i = i;
          if (s.sayi > 1) e.style.setProperty('--b', Math.min(26, 9 + s.sayi * 3) + 'px');
          e.innerHTML = '<i></i><b>' + s.ad + '</b>';
          nk.appendChild(e);
        });
        (yollar || []).forEach(function (yl, i) {
          var p = liste[yl[0]], q = liste[yl[1]]; if (!p || !q) return;
          var x1 = x(p.lon), y1 = y(p.lat), x2 = x(q.lon), y2 = y(q.lat), k = 0.18;
          var cx = (x1 + x2) / 2 + (y2 - y1) * k, cy = (y1 + y2) / 2 - (x2 - x1) * k;
          var pa = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          pa.setAttribute('d', 'M' + x1 + ' ' + y1 + 'Q' + cx + ' ' + cy + ' ' + x2 + ' ' + y2);
          pa.setAttribute('class', 'yol'); pa.setAttribute('vector-effect', 'non-scaling-stroke'); pa.dataset.i = i;
          yg.appendChild(pa);
        });
        api.ayikla();
      },
      /* Üst üste binen etiketleri gizler; nokta kalır, dokununca yine okunur */
      ayikla: function () {
        var kul = [], nok = [], sinir = ic.getBoundingClientRect(); if (!sinir.width) return;
        var ns = [].slice.call(nk.children);
        ns.sort(function (p, q) { return (q.classList.contains('buyuk') ? 1 : 0) - (p.classList.contains('buyuk') ? 1 : 0); });
        ns.forEach(function (n) { nok.push([n, n.querySelector('i').getBoundingClientRect()]); });
        ns.forEach(function (n) {
          n.classList.remove('gizli-ad');
          var ad = n.querySelector('b'), ilk = n.dataset.yon = n.dataset.yon || (n.className.match(/yon-(\w+)/) || [])[1], sira = [ilk, 'sag', 'sol', 'ust', 'alt'], i, r, cak = true;
          for (i = 0; i < 5 && cak; i++) {
            if (i && sira[i] === ilk) continue;
            n.className = n.className.replace(/yon-\w+/, 'yon-' + sira[i]); r = ad.getBoundingClientRect(); cak = carpar(r, n);
          }
          if (cak) { n.className = n.className.replace(/yon-\w+/, 'yon-' + ilk); n.classList.add('gizli-ad'); } else kul.push(r);
        });
        function kes(r, k) { return !(r.right < k.left - 2 || r.left > k.right + 2 || r.bottom < k.top || r.top > k.bottom); }
        function carpar(r, n) {
          return r.left < sinir.left + 2 || r.right > sinir.right - 2 || r.top < sinir.top || r.bottom > sinir.bottom || kul.some(function (k) { return kes(r, k); }) || nok.some(function (k) { return k[0] !== n && kes(r, k[1]); });
        }
      },
      vurgula: function (is) {
        [].forEach.call(nk.children, function (n) { n.classList.toggle('secili', is.indexOf(+n.dataset.i) > -1); });
        [].forEach.call(yg.children, function (n) { n.classList.toggle('acik', n.dataset.i !== undefined && +n.dataset.i <= Math.max.apply(null, is) - 1); });
      },
      gorunum: function (g) {
        b = kutu(g); ic.style.aspectRatio = b[2] + '/' + b[3];
        var s = ic.querySelector('svg'); s.setAttribute('viewBox', b.join(' '));
        s.querySelector('.ag').setAttribute('d', enlemBoylam(b));
        var c = karaCizimi(g), p = s.querySelector('.kara'); p.setAttribute('d', c.d); p.setAttribute('transform', 'scale(' + c.o + ')');
      }
    };
    api.sehirler(o.sehirler || [], o.yollar);
    if (window.ResizeObserver) { var ro = new ResizeObserver(function () { api.ayikla(); }); ro.observe(ic); A.temizlik.push(function () { ro.disconnect(); }); }
    return api;
  };

  /* 37.53, 27.28 → 37°32′ K, 27°17′ D */
  A.koordinat = function (k) {
    var f = function (v, p, n) { var m = Math.abs(v), d = Math.floor(m), dk = Math.round((m - d) * 60); if (dk === 60) { d++; dk = 0; } return d + '°' + (dk < 10 ? '0' : '') + dk + '′ ' + (v < 0 ? n : p); };
    return f(k[0], 'K', 'G') + ', ' + f(k[1], 'D', 'B');
  };
})(ATLAS);
