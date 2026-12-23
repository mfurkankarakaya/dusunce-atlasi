/* Düşünce Atlası — konuya özel deneyler ve sahne çizimleri */
(function (A) {
  'use strict';
  var G = A.gorsel, S = A.satir, M = A.metin;
  A.sahneler = {};
  var yaz = function (n, b) { return n.toLocaleString('tr-TR', { maximumFractionDigits: b == null ? 1 : b }); };

  /* İç içe halkalar: merkezden dışa */
  G.halka = function (v, kap) {
    var n = v.halkalar.length, h = '', i, r;
    for (i = n - 1; i >= 0; i--) { r = 22 + (96 - 22) * i / (n - 1); h += '<circle data-i="' + i + '" cx="100" cy="100" r="' + r.toFixed(1) + '" style="--d:' + (i / (n - 1)) + '"/>'; }
    kap.innerHTML = '<div class="halka"><svg viewBox="0 0 200 200" aria-hidden="true">' + h + '</svg><div class="halka-yan"><div class="secenekler" role="group" aria-label="Halka seç"></div><div class="pano" aria-live="polite"></div></div></div>';
    var p = kap.querySelector('.pano'), cs = kap.querySelectorAll('circle'), sk = kap.querySelector('.secenekler');
    var d = A.dugmeler(sk.parentNode, v.halkalar.map(function (x) { return S(x.b); }), git, 0, 'Halka seç'); sk.replaceWith(d);
    function git(k) { [].forEach.call(cs, function (c) { c.classList.toggle('secili', +c.dataset.i === k); }); p.innerHTML = '<h4>' + S(v.halkalar[k].b) + '</h4>' + M(v.halkalar[k].m); }
    [].forEach.call(cs, function (c) { c.addEventListener('click', function () { d.children[+c.dataset.i].click(); }); });
    git(0);
  };

  /* Pisagor: tek telin sayı oranları (sesli) */
  G.monokord = function (v, kap) {
    var or = [['Boş tel', 1, 1, 'Telin tamamı titreşiyor. Öteki sesleri bununla karşılaştıracağız.'], ['Oktav', 2, 1, 'Tel ikiye bölündü. Aynı ses, daha tiz geliyor: oran 2 : 1.'], ['Beşli', 3, 2, 'Telin üçte ikisi titreşiyor: 3 : 2. Oktavdan sonra en kaynaşan aralık.'], ['Dörtlü', 4, 3, 'Telin dörtte üçü: 4 : 3. Beşli ile dörtlü üst üste konunca oktav çıkar: 3/2 × 4/3 = 2.'], ['Karışık bir oran', 45, 32, 'Oran 45 : 32. Sayılar büyüdü, uyum gerginleşti. Pisagorculara göre uyum, küçük tam sayıların işiydi.']];
    kap.innerHTML = '<div class="monokord"><svg viewBox="0 0 640 120" aria-hidden="true"><rect x="16" y="78" width="608" height="26" rx="4" class="kutu"/><path class="tel sabit" d="M30 60H610"/><path class="tel titreyen"/><path class="esik" d="M-9 78 0 58 9 78Z"/><path class="bas" d="M24 78V54h12V78M604 78V54h12V78"/></svg><div class="pano" aria-live="polite"></div></div>';
    var t = kap.querySelector('.titreyen'), e = kap.querySelector('.esik'), p = kap.querySelector('.pano'), ses = null, raf = 0, kur = false;
    A.dugmeler(kap, or.map(function (o) { return o[0] + (o[1] > 1 ? ' (' + o[1] + ' : ' + o[2] + ')' : ''); }), cal, 0, 'Oran seç');
    kap.firstElementChild.after(kap.lastElementChild);
    function tel(uz, g) { t.setAttribute('d', 'M30 60Q' + (30 + uz / 2) + ' ' + (60 + g) + ' ' + (30 + uz) + ' 60'); }
    function cal(i) {
      var o = or[i], uz = 580 * o[2] / o[1]; e.setAttribute('transform', 'translate(' + (30 + uz) + ' 0)'); e.style.opacity = i ? 1 : 0;
      p.innerHTML = '<p>' + o[3] + '</p>'; cancelAnimationFrame(raf); tel(uz, 0);
      if (!kur) return;
      if (!A.azHareket()) { var t0 = performance.now(); (function dal(s) { var g = (s - t0) / 1000; if (g > 1.6) { tel(uz, 0); return; } tel(uz, 26 * Math.exp(-2.4 * g) * Math.sin(g * 60)); raf = requestAnimationFrame(dal); })(t0); }
      try {
        ses = ses || new (window.AudioContext || window.webkitAudioContext)(); if (ses.resume) ses.resume();
        [196, 196 * o[1] / o[2]].forEach(function (f, j) {
          if (!i && j) return;
          [1, 2, 3].forEach(function (k) { var os = ses.createOscillator(), gn = ses.createGain(), z = ses.currentTime + j * 0.45; os.frequency.value = f * k; os.type = 'sine'; gn.gain.setValueAtTime(0.0001, z); gn.gain.exponentialRampToValueAtTime(0.16 / (k * k), z + 0.02); gn.gain.exponentialRampToValueAtTime(0.0001, z + 1.9); os.connect(gn); gn.connect(ses.destination); os.start(z); os.stop(z + 2); });
        });
      } catch (x) { /* ses yoksa çizim yeter */ }
    }
    cal(0); kur = true;
    A.temizlik.push(function () { cancelAnimationFrame(raf); if (ses) ses.close(); });
  };

  /* Zenon: Akhilleus ile kaplumbağa (10 kat hız, 100 m avans) */
  G.akhilleus = function (v, kap) {
    var n = 0;
    kap.innerHTML = '<div class="kosu"><svg viewBox="0 0 640 110" aria-hidden="true"><path class="zemin" d="M20 82H620"/><path class="bitis" d="M584.4 30V92"/><g class="k-a"><circle r="9" cy="-14"/><path d="M0-5V12M0 0-9 7M0 0 9 5M0 12-8 24M0 12 8 24"/></g><g class="k-t"><path d="M-13 6A13 11 0 0 1 13 6Z"/><circle cx="17" cy="2" r="4"/></g></svg><div class="pano" aria-live="polite"></div><div class="secenekler"><button type="button" class="ad">Bir adım daha</button><button type="button" class="sf">Baştan başla</button></div></div>';
    var a = kap.querySelector('.k-a'), t = kap.querySelector('.k-t'), p = kap.querySelector('.pano'), X = function (m) { return 30 + m * 4.99; };
    function ciz() {
      var ak = 0, k = 100, i; for (i = 0; i < n; i++) { ak = k; k = 100 + ak / 10; }
      a.setAttribute('transform', 'translate(' + X(ak) + ' 56)'); t.setAttribute('transform', 'translate(' + X(k) + ' 74)');
      p.innerHTML = n === 0 ? '<p>Akhilleus on kat hızlı, kaplumbağa 100 metre önde. Zenon soruyor: Akhilleus onu yakalayabilir mi?</p>' :
        '<p><strong>' + n + '. adım.</strong> Akhilleus ' + yaz(ak, 6) + ' metrede. Kaplumbağa bu sırada ilerledi, hâlâ ' + yaz(k - ak, 7) + ' metre önde.</p>' + (n > 4 ? '<p>Adımlar bitmiyor ama toplam mesafe de sonsuza gitmiyor: 100 + 10 + 1 + 0,1 + … = 111,111… metre (dikey çizgi). Sonsuz sayıda parçanın sonlu bir toplamı olabilir. Matematik bunu ancak 19. yüzyılda limit kavramıyla kesin biçimde ifade etti.</p>' : '');
      kap.querySelector('.ad').disabled = n >= 7;
    }
    kap.querySelector('.ad').addEventListener('click', function () { n++; ciz(); }); kap.querySelector('.sf').addEventListener('click', function () { n = 0; ciz(); });
    ciz();
  };

  /* Platon: mağara. data-adim ile katmanlar açılır (bkz. style.css .magara) */
  A.sahneler.magara = {
    ciz: function () {
      return '<svg class="magara" viewBox="0 0 520 330" role="img" aria-label="Mağara kesiti: solda gölgelerin düştüğü duvar, ortada zincirli insanlar, arkalarında duvar ve ateş, sağda gün ışığına çıkan yol"><rect class="gok" width="520" height="330"/><circle class="gunes" cx="470" cy="42" r="22"/><g class="isin"><path d="M470 8V0M504 42h10M494 18l7-7M446 18l-7-7M494 66l7 7"/></g><path class="agac" d="M424 92v-22M424 74c-16 0-18-22-6-26 2-16 26-14 26 2 12 6 6 24-8 24Z"/>' +
        '<path class="oyuk" d="M40 138C120 112 260 120 330 150 380 146 410 120 432 92L486 97C462 160 430 214 380 252 300 286 120 290 44 268Z"/><path class="cikis" d="M432 92 486 97C474 128 460 156 444 180 420 170 408 150 402 126 414 116 424 104 432 92Z"/><path class="isik" d="M42 142C90 128 130 124 146 126 160 170 156 226 140 276 104 276 70 274 45 267Z"/><path class="tas" fill-rule="evenodd" d="M0 92C120 70 260 96 360 92L520 100V330H0ZM40 138C120 112 260 120 330 150 380 146 410 120 432 92L486 97C462 160 430 214 380 252 300 286 120 290 44 268Z"/><path class="zemin" d="M44 268C120 290 300 286 380 252L300 262 60 262Z"/>' +
        '<g class="golge"><path d="M62 206c0-14 20-14 20 0v18H62ZM72 184a8 8 0 1 1 .1 0ZM96 226l6-34 10 4 6-10 8 40Z"/></g>' +
        '<g class="mahkum"><g transform="translate(168 236)"><circle r="9" cy="-24"/><path d="M-8-14H8L12 12H-12Z"/><path class="zincir" d="M-14 12H16M16 12V22"/></g><g transform="translate(204 236)"><circle r="9" cy="-24"/><path d="M-8-14H8L12 12H-12Z"/><path class="zincir" d="M-14 12H16M16 12V22"/></g></g>' +
        '<g class="kukla"><path class="duvarcik" d="M246 262V222H258V262Z"/><path d="M252 222V204M246 204h12l-6-18Z"/></g>' +
        '<g class="ates"><path d="M306 258c-16-8-12-26-2-36 0 8 6 8 6 0 10 8 16 28-4 36Z"/><path class="odun" d="M290 260H324"/></g>' +
        '<g class="yolcu"><circle r="8" cy="-20"/><path d="M0-12V8M0-6-9 2M0-6 9-2M0 8-7 22M0 8 7 22"/></g></svg>';
    },
    adim: function (s, i) {
      var y = [[240, 238, 0], [272, 236, 1], [392, 200, 1], [448, 76, 1], [272, 236, 1]][i] || [240, 238, 0], g = s.querySelector('.yolcu');
      g.setAttribute('transform', 'translate(' + y[0] + ' ' + y[1] + ')'); g.style.opacity = y[2];
    }
  };

  /* Kant: ham duyumdan deneyime */
  A.sahneler.gozluk = {
    ciz: function () {
      var h = '', i, r = 7; for (i = 0; i < 60; i++) { r = (r * 73 + 41) % 997; var a = r % 440 + 40; r = (r * 73 + 41) % 997; h += '<circle cx="' + a + '" cy="' + (r % 230 + 35) + '" r="' + (3 + i % 4) + '" class="d' + (i % 3) + '"/>'; }
      return '<svg class="gozluk" viewBox="0 0 520 300" role="img" aria-label="Dağınık duyumlardan düzenli bir deneyime geçiş"><g class="ham">' + h + '</g><g class="uzam"><path class="ufuk" d="M30 210H490"/><circle class="gunes" cx="400" cy="80" r="30"/><path class="tas" d="M150 210c4-40 40-54 74-50 40 4 58 26 60 50Z"/></g><g class="zaman"><path d="M150 256H410M400 249l12 7-12 7"/><text x="160" y="246">önce</text><text x="372" y="246">sonra</text></g><g class="kat"><path d="M372 98 286 158M300 140l-14 18 22-6"/><text x="300" y="112" text-anchor="end">ısıtıyor</text></g></svg>';
    }
  };

  /* Aristoteles: altın orta */
  G.altinorta = function (v, kap) {
    var e = v.erdemler, k = 0;
    A.dugmeler(kap, e.map(function (x) { return S(x.orta); }), function (i) { k = i; r.value = 50; ciz(); }, 0, 'Erdem seç');
    var d = A.el('<div class="orta"><div class="orta-uc"><span></span><span></span><span></span></div><input type="range" min="0" max="100" value="50" aria-label="Eksiklikten aşırılığa"><div class="pano" aria-live="polite"></div></div>'); kap.appendChild(d);
    var r = d.querySelector('input'), u = d.querySelectorAll('.orta-uc span'), p = d.querySelector('.pano');
    function ciz() { var x = e[k], y = +r.value, b = y < 34 ? 0 : y > 66 ? 2 : 1; u[0].textContent = x.az; u[1].textContent = x.orta; u[2].textContent = x.cok; [].forEach.call(u, function (z, i) { z.classList.toggle('acik', i === b); }); p.innerHTML = '<h4>' + [x.az, x.orta, x.cok][b] + '</h4><p>' + S(x.m[b]) + '</p>'; }
    r.addEventListener('input', ciz); ciz();
  };

  /* Tümeller tartışması */
  G.tumeller = function (v, kap) {
    var u = ['M0-20 20 16H-20Z', 'M-14-18 22 14H-20Z', 'M4-22 16 16-18 10Z'];
    var svg = A.el('<svg class="tumel" viewBox="0 0 520 220" aria-hidden="true"><path class="ayrac" d="M20 112H500"/><g class="ust-t"><path d="M0-26 25 18H-25Z" transform="translate(260 60)"/><path class="bag" d="M240 88 130 140M260 88V136M280 88 390 140"/></g><g class="zihin"><circle cx="260" cy="58" r="42"/><path d="M0-18 18 12H-18Z" transform="translate(260 60)"/></g><g class="ses"><text x="260" y="70" text-anchor="middle">“üçgen”</text></g><g class="tekler">' + [120, 260, 400].map(function (X, i) { return '<g transform="translate(' + X + ' 168)"><path d="' + u[i] + '"/><path class="ic" d="M0-13 12 10H-12Z"/></g>'; }).join('') + '</g></svg>');
    var p = document.createElement('div'); p.className = 'pano';
    A.dugmeler(kap, v.gorusler.map(function (g) { return S(g.ad); }), goster, 0, 'Görüş seç'); kap.appendChild(svg); kap.appendChild(p);
    function goster(i) { svg.dataset.g = i; p.innerHTML = '<h4>' + S(v.gorusler[i].b) + '</h4>' + M(v.gorusler[i].m); } goster(0);
  };

  /* Gökyüzü: yer merkezli / güneş merkezli */
  G.gokyuzu = function (v, kap) {
    var mod = 0, t = 0.6, raf = 0, oyn = false, son = 0;
    var svg = A.el('<svg class="gok-duzen" viewBox="0 0 420 420" role="img" aria-label="Yer ve Güneş merkezli iki gökyüzü düzeni"><g class="yor"></g><path class="iz"/><path class="bakis"/><circle class="gunes" r="15"/><circle class="yer" r="9"/><circle class="mars" r="7"/><text class="e-g">Güneş</text><text class="e-y">Yer</text><text class="e-m">Mars</text></svg>');
    var p = document.createElement('div'); p.className = 'pano'; var yan = document.createElement('div'); yan.className = 'gok-yan'; var dz = document.createElement('div'); dz.className = 'gok-kap';
    kap.appendChild(dz); dz.appendChild(svg); dz.appendChild(yan);
    A.dugmeler(yan, ['Yer merkezde', 'Güneş merkezde'], function (i) { mod = i; ciz(); }, 0, 'Düzen seç'); yan.appendChild(p);
    var b = A.el('<button type="button" class="oynat">Gezegenleri döndür</button>'); yan.appendChild(b);
    var kay = A.el('<label class="kaydir">Zaman <input type="range" min="0" max="1000" value="50"></label>'); yan.appendChild(kay); var r = kay.querySelector('input');
    var Re = 72, Rm = 110, q = function (c) { return svg.querySelector(c); };
    function kon(t) { var e = [Re * Math.cos(t), -Re * Math.sin(t)], m = [Rm * Math.cos(t / 1.881), -Rm * Math.sin(t / 1.881)]; return [e, m]; }
    function yer(k, x, y) { q('.' + k).setAttribute('cx', x); q('.' + k).setAttribute('cy', y); }
    function ad(k, x, y) { q('.' + k).setAttribute('x', x + 13); q('.' + k).setAttribute('y', y - 11); }
    function ciz() {
      var c = 210, k = kon(t), e = k[0], m = k[1], i, z, d = '';
      if (mod) { /* Güneş merkezli */
        yer('gunes', c, c); yer('yer', c + e[0], c + e[1]); yer('mars', c + m[0], c + m[1]); ad('e-g', c, c); ad('e-y', c + e[0], c + e[1]); ad('e-m', c + m[0], c + m[1]);
        q('.yor').innerHTML = '<circle cx="210" cy="210" r="' + Re + '"/><circle cx="210" cy="210" r="' + Rm + '"/>'; q('.iz').setAttribute('d', '');
        q('.bakis').setAttribute('d', 'M' + (c + e[0]) + ' ' + (c + e[1]) + 'L' + (c + e[0] + (m[0] - e[0]) * 3) + ' ' + (c + e[1] + (m[1] - e[1]) * 3));
      } else {
        yer('yer', c, c); yer('gunes', c - e[0], c - e[1]); yer('mars', c + m[0] - e[0], c + m[1] - e[1]); ad('e-y', c, c); ad('e-g', c - e[0], c - e[1]); ad('e-m', c + m[0] - e[0], c + m[1] - e[1]);
        q('.yor').innerHTML = '<circle cx="210" cy="210" r="' + Re + '"/>';
        for (i = 0; i < 260; i++) { z = kon(t - i * 0.055); if (t - i * 0.055 < 0) break; d += (i ? 'L' : 'M') + (c + z[1][0] - z[0][0]).toFixed(1) + ' ' + (c + z[1][1] - z[0][1]).toFixed(1); }
        q('.iz').setAttribute('d', d); q('.bakis').setAttribute('d', '');
      }
      p.innerHTML = mod ? '<h4>Aynı hareket, tek hamlede</h4><p>Yer ile Mars aynı yönde dönüyor ama Yer daha hızlı. İçeriden geçtiğimiz anda Mars bize geri gidiyormuş gibi görünür; hızlı giden bir trenden yan treni izlemek gibi. Düğümlere gerek kalmaz.</p>' : '<h4>Mars neden geri dönüyor?</h4><p>Yeri sabit tutarsan Mars’ın yolu ilmek ilmek düğümlenir. Batlamyus bu düğümleri daire üstüne daire (ilmek çemberi) bindirerek hesaplıyordu. Hesap işe yarıyordu; bedeli karmaşıklıktı.</p>';
    }
    function dal(s) { if (!oyn) return; t += Math.min(50, s - son) * 0.0011; son = s; if (t > 28) t = 0.1; r.value = t / 28 * 1000; ciz(); raf = requestAnimationFrame(dal); }
    b.addEventListener('click', function () { oyn = !oyn; b.textContent = oyn ? 'Durdur' : 'Gezegenleri döndür'; son = performance.now(); if (oyn) raf = requestAnimationFrame(dal); });
    r.addEventListener('input', function () { t = r.value / 1000 * 28 + 0.05; ciz(); });
    t = 1.4; ciz(); A.temizlik.push(function () { oyn = false; cancelAnimationFrame(raf); });
  };

  /* Zihin-beden modelleri */
  G.zihinbeden = function (v, kap) {
    var xs = [90, 210, 330, 450];
    var svg = A.el('<svg class="zb" viewBox="0 0 520 210" aria-hidden="true"><path class="hat z" d="M50 60H490"/><path class="hat b" d="M50 160H490"/><g class="oklar"></g><g class="n z">' + xs.map(function (x) { return '<circle cx="' + x + '" cy="60" r="11"/>'; }).join('') + '</g><g class="n b">' + xs.map(function (x) { return '<rect x="' + (x - 10) + '" y="150" width="20" height="20" rx="3"/>'; }).join('') + '</g><text x="50" y="36">Zihin</text><text x="50" y="197">Beden</text><g class="tanri"><circle cx="270" cy="110" r="17"/><text x="296" y="115">Tanrı</text></g></svg>');
    var ok = function (x1, y1, x2, y2) { var a = Math.atan2(y2 - y1, x2 - x1), c = function (o) { return (x2 - 9 * Math.cos(a + o)) + ' ' + (y2 - 9 * Math.sin(a + o)); }; return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '"/><path class="ok" d="M' + x2 + ' ' + y2 + 'L' + c(0.45) + 'L' + c(-0.45) + 'Z"/>'; };
    var cz = [ok(90, 72, 90, 147) + ok(210, 148, 210, 73) + ok(330, 72, 330, 147) + ok(450, 148, 450, 73), ok(102, 66, 256, 102) + ok(256, 120, 103, 154) + ok(440, 154, 286, 119) + ok(286, 101, 438, 65), xs.map(function (x) { return '<path class="es" d="M' + (x - 3) + ' 72V149M' + (x + 3) + ' 72V149"/>'; }).join(''), ok(262, 95, 102, 68) + ok(278, 95, 436, 66) + ok(262, 125, 103, 152) + ok(278, 125, 437, 152)];
    var p = document.createElement('div'); p.className = 'pano';
    A.dugmeler(kap, v.modeller.map(function (m) { return S(m.ad); }), git, 0, 'Model seç'); kap.appendChild(svg); kap.appendChild(p);
    function git(i) { svg.querySelector('.oklar').innerHTML = cz[i]; svg.querySelector('.tanri').style.display = i === 1 || i === 3 ? '' : 'none'; svg.dataset.m = i; p.innerHTML = '<h4>' + S(v.modeller[i].b) + '</h4>' + M(v.modeller[i].m); } git(0);
  };

  /* Hume: bilardo topları */
  G.bilardo = function (v, kap) {
    var raf = 0, say = 0;
    kap.innerHTML = '<div class="bilardo"><svg viewBox="0 0 640 170" aria-hidden="true"><rect class="masa" x="6" y="6" width="628" height="158" rx="10"/><circle class="t1" r="18" cy="85" cx="110"/><circle class="t2" r="18" cy="85" cx="340"/></svg><div class="secenekler"><button type="button" class="vur">Vur</button></div><div class="pano" aria-live="polite"><p>Vur ve dikkatle bak. Soru şu: Gözünle tam olarak ne gördün?</p></div></div>';
    var a = kap.querySelector('.t1'), b = kap.querySelector('.t2'), p = kap.querySelector('.pano'), d = kap.querySelector('.vur');
    var soz = ['<p><strong>Gördüklerin:</strong> Beyaz top yaklaştı, değdi, öteki top hareket etti. Yakınlık ve sıra var. Peki ikisini birbirine bağlayan “zorunluluk”u gördün mü?</p>', '<p><strong>İkinci kez:</strong> Aynı sıra. Zihnin artık beklemeye başladı. Hume’a göre topların arasında yeni bir şey belirmedi; değişen sensin.</p>', '<p><strong>Üçüncü kez:</strong> Top daha değmeden ötekinin gideceğini “biliyordun”. Hume bu bilginin adını koyar: alışkanlık. Neden–sonuç bağını dünyada görmeyiz, tekrarların içimizde bıraktığı beklentiyi dünyaya yansıtırız.</p>'];
    d.addEventListener('click', function () {
      d.disabled = true; var t0 = 0;
      (function dal(s) { t0 = t0 || s; var g = (s - t0) / 1000, h = A.azHareket() ? 99 : g; a.setAttribute('cx', Math.min(304, 110 + h * 260)); b.setAttribute('cx', Math.min(560, 340 + Math.max(0, h - 0.746) * 240)); if (h < 1.7) raf = requestAnimationFrame(dal); else { p.innerHTML = soz[Math.min(2, say++)]; setTimeout(function () { a.setAttribute('cx', 110); b.setAttribute('cx', 340); d.disabled = false; d.textContent = 'Bir daha vur'; }, 900); } })(performance.now());
    });
    A.temizlik.push(function () { cancelAnimationFrame(raf); });
  };

  /* Bentham: haz hesabı */
  G.hazhesabi = function (v, kap) {
    var olc = ['Yoğunluk', 'Süre', 'Kesinlik', 'Yakınlık', 'Doğurganlık', 'Saflık', 'Kapsam'];
    kap.innerHTML = '<div class="haz"><div class="haz-iki">' + v.secenekler.map(function (s, i) {
      return '<fieldset data-i="' + i + '"><legend>' + S(s.ad) + '</legend>' + olc.map(function (o, j) { return '<label><span>' + o + '</span><input type="range" min="0" max="10" value="' + s.d[j] + '" data-j="' + j + '"></label>'; }).join('') + '<p class="toplam"></p></fieldset>'; }).join('') + '</div><div class="pano" aria-live="polite"></div></div>';
    var f = kap.querySelectorAll('fieldset'), p = kap.querySelector('.pano');
    function h() { var t = [].map.call(f, function (x) { var z = [].reduce.call(x.querySelectorAll('input'), function (a, b) { return a + (+b.value); }, 0); x.querySelector('.toplam').textContent = 'Toplam: ' + z; return z; }); p.innerHTML = '<p>' + (t[0] === t[1] ? 'Hesap eşit çıktı. Bentham’a göre iki seçenek ahlaken aynı değerde.' : 'Hesap “' + v.secenekler[t[0] > t[1] ? 0 : 1].ad + '” diyor.') + ' ' + S(v.soru) + '</p>'; }
    kap.addEventListener('input', h); h();
  };

  /* Popper: dört kart (Wason seçme görevi) */
  G.dortkart = function (v, kap) {
    var kr = [['A', 1, 'A’nın arkasında tek sayı varsa kural yıkılır. Çevirmelisin.'], ['K', 0, 'K sessiz harf; kural onun hakkında bir şey söylemiyor.'], ['4', 0, 'Arkasında sessiz harf çıksa bile kural bozulmaz: “çiftse seslidir” denmedi.'], ['7', 1, '7’nin arkasında sesli harf varsa kural yıkılır. En sık unutulan kart budur.']];
    kap.innerHTML = '<div class="kartlar"><p class="durum">Her kartın bir yüzünde harf, öbür yüzünde sayı var. Kural: <strong>Bir yüzde sesli harf varsa öbür yüzde çift sayı vardır.</strong> Kuralın doğru olup olmadığını anlamak için hangi kartları mutlaka çevirmelisin?</p><div class="dort">' + kr.map(function (k, i) { return '<button type="button" aria-pressed="false" data-i="' + i + '">' + k[0] + '</button>'; }).join('') + '</div><div class="secenekler"><button type="button" class="bak">Seçimimi denetle</button></div><div class="pano" aria-live="polite" hidden></div></div>';
    var bs = kap.querySelectorAll('.dort button'), p = kap.querySelector('.pano');
    [].forEach.call(bs, function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); }); });
    kap.querySelector('.bak').addEventListener('click', function () {
      var ok = [].every.call(bs, function (b, i) { return (b.getAttribute('aria-pressed') === 'true') === !!kr[i][1]; }); p.hidden = false;
      p.innerHTML = '<h4>' + (ok ? 'Doğru: A ve 7.' : 'Doğru seçim A ve 7.') + '</h4><ul>' + kr.map(function (k) { return '<li><strong>' + k[0] + ':</strong> ' + k[2] + '</li>'; }).join('') + '</ul><p>Çoğu kişi kuralı doğrulayacak örneklere (A ve 4) uzanır. Popper’a göre bilimin farkı tam burada: 7’yi çevirmek, yani kendi kuralını yıkabilecek yere bakmak.</p>';
    });
  };

  /* Rawls: bilgisizlik peçesi */
  G.bilgisizlik = function (v, kap) {
    var t = v.toplumlar, sec = -1;
    kap.innerHTML = '<div class="pece"><p class="durum">Üç toplumdan birini seçeceksin. Kim olacağını bilmiyorsun: zengin mi doğacaksın, yoksul mu, bilmiyorsun. Önce seç, sonra peçeyi kaldır.</p><div class="toplumlar">' + t.map(function (x, i) {
      return '<button type="button" aria-pressed="false" data-i="' + i + '"><strong>' + S(x.ad) + '</strong><span class="gelir">' + x.g.map(function (g) { return '<i style="height:' + g + '%"><em>' + g + '</em></i>'; }).join('') + '</span><span>' + S(x.m) + '</span></button>'; }).join('') + '</div><div class="secenekler"><button type="button" class="kaldir" disabled>Peçeyi kaldır</button></div><div class="pano" aria-live="polite" hidden></div></div>';
    var bs = kap.querySelectorAll('.toplumlar button'), k = kap.querySelector('.kaldir'), p = kap.querySelector('.pano');
    [].forEach.call(bs, function (b, i) { b.addEventListener('click', function () { sec = i; [].forEach.call(bs, function (c, j) { c.setAttribute('aria-pressed', i === j); [].forEach.call(c.querySelectorAll('i'), function (z) { z.classList.remove('sen'); }); }); k.disabled = false; p.hidden = true; }); });
    k.addEventListener('click', function () {
      var r = Math.floor(Math.random() * 5); [].forEach.call(bs[sec].querySelectorAll('i'), function (z, j) { z.classList.toggle('sen', j === r); });
      p.hidden = false; p.innerHTML = '<h4>Beş kişiden ' + (r + 1) + '. sıradaki sen oldun. Payın: ' + t[sec].g[r] + '</h4><p>' + S(t[sec].yorum) + '</p><p>Peçeyi birkaç kez daha kaldır. Şans değiştikçe seçiminden memnun kalıyor musun?</p>';
    });
  };

  /* Foucault: panoptikon */
  G.panoptikon = function (v, kap) {
    var n = 16, h = '', i, sec = 3;
    for (i = 0; i < n; i++) { var a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, P = function (r, z) { return (160 + r * Math.cos(z)).toFixed(1) + ' ' + (160 + r * Math.sin(z)).toFixed(1); }; h += '<path class="hucre" data-i="' + i + '" d="M' + P(108, a) + 'L' + P(150, a) + 'A150 150 0 0 1 ' + P(150, b) + 'L' + P(108, b) + 'A108 108 0 0 0 ' + P(108, a) + 'Z"/><circle class="insan" r="4.5" cx="' + (160 + 129 * Math.cos((a + b) / 2)).toFixed(1) + '" cy="' + (160 + 129 * Math.sin((a + b) / 2)).toFixed(1) + '"/>'; }
    kap.innerHTML = '<div class="gok-kap"><svg class="panop" viewBox="0 0 320 320" aria-hidden="true">' + h + '<path class="gozet"/><circle class="kule" cx="160" cy="160" r="26"/><circle class="muhafiz" cx="160" cy="160" r="7"/></svg><div class="gok-yan"></div></div>';
    var s = kap.querySelector('svg'), y = kap.querySelector('.gok-yan'), p = document.createElement('div'); p.className = 'pano'; p.setAttribute('aria-live', 'polite');
    A.dugmeler(y, ['Kuşbakışı', 'Mahkûmun gözünden', 'Kule boşken'], git, 0, 'Bakış seç'); y.appendChild(p);
    var m = ['<h4>Kuleden bakış</h4><p>Ortada kule, çevrede tek kişilik hücreler. Işık dışarıdan vurduğu için muhafız herkesi görebilir; mahkûmlar ne kuleyi ne birbirini.</p>', '<h4>Hücreden bakış</h4><p>Kulede biri var mı, bana mı bakıyor? Bilemezsin. Bilemediğin için her an bakılıyormuş gibi davranırsın.</p>', '<h4>Kimse yok, düzen sürüyor</h4><p>Muhafız gitti, davranışlar değişmedi. Foucault’nun derdi hapishane mimarisi değil, bu düzeneğin mantığı: Gözetim içe alındığında iktidar kendiliğinden işler. Okul sırası, fabrika vardiyası ve ekran başı da bu soruyla okunabilir.</p>'];
    function git(i) { s.dataset.g = i; p.innerHTML = m[i]; var a = (sec + 0.5) / n * 2 * Math.PI; s.querySelector('.gozet').setAttribute('d', 'M160 160L' + (160 + 108 * Math.cos(a - 0.19)) + ' ' + (160 + 108 * Math.sin(a - 0.19)) + 'L' + (160 + 108 * Math.cos(a + 0.19)) + ' ' + (160 + 108 * Math.sin(a + 0.19)) + 'Z'); } git(0);
  };
})(ATLAS);
