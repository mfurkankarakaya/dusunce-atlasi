/* Düşünce Atlası — uygulama: yönlendirme, bölüm sayfası, arama, tema, yazı boyu */
(function (A) {
  'use strict';
  var kok = document.getElementById('icerik'), $ = function (s, k) { return (k || document).querySelector(s); }, html = document.documentElement;
  A.bolumler.sort(function (a, b) { return a.no - b.no; });

  /* ---------- Bölüm sayfası ---------- */
  function bolumSayfa(b) {
    var on = A.bolumNo(b.no - 1), so = A.bolumNo(b.no + 1), oku = A.sakla.al('okunan', []), kosAd = { siyaset: 'Siyasi düzen', ekonomi: 'Ekonomi', cografya: 'Coğrafya', gundelik: 'Gündelik yaşam' };
    var bas = [['kosullar', 'Zemin']], g = '';
    b.govde.forEach(function (x, i) {
      if (x.b && x.h) { bas.push(['b' + i, x.b]); g += '<section class="yazi" id="b' + i + '"><h2>' + A.satir(x.b) + '</h2>' + A.metin(x.h) + '</section>'; }
      else if (x.h && !x.k) g += '<div class="yazi">' + A.metin(x.h) + '</div>';
      else if (x.k) g += '<aside class="kutu-' + x.k + '"><h3>' + A.satir(x.b) + '</h3>' + A.metin(x.h) + '</aside>';
      else if (x.g) g += '<figure class="gorsel g-' + x.g + '"><figcaption><h3>' + A.satir(x.baslik) + '</h3>' + (x.not ? '<p>' + A.satir(x.not) + '</p>' : '') + '</figcaption><div class="g-kap" data-g="' + i + '"></div>' + (x.dip ? '<p class="dip">' + A.satir(x.dip) + '</p>' : '') + '</figure>';
    });
    bas.push(['serit', 'Paralel zaman'], ['rivayet', 'Rivayet mi, bilgi mi?'], ['iz', 'Bıraktığı iz'], ['yokla', 'Kendini yokla']);
    kok.innerHTML = '<article class="bolum k' + b.kisim + '"><header class="kapak"><div class="kapak-yazi"><p class="kapak-ust"><a href="#/bolumler">' + A.kisimlar[b.kisim - 1].ad + '</a>, bölüm ' + b.no + '</p><h1>' + b.baslik + '</h1><p class="kapak-alt">' + b.alt + '</p><p class="kapak-soru">' + A.satir(b.soru) + '</p><p class="konum">' + b.yer + ' <span>' + A.koordinat(b.koordinat) + '</span><br>' + b.yilYazi + '</p></div><div class="kapak-harita"></div></header>' +
      '<div class="bolum-ic"><nav class="icindekiler" aria-label="Bölüm içindekiler"><details><summary>Bu bölümde</summary><ol>' + bas.map(function (x) { return '<li><a href="#' + x[0] + '" data-hedef="' + x[0] + '">' + A.duz(x[1]) + '</a></li>'; }).join('') + '</ol></details></nav><div class="akan">' +
      '<div class="yazi giris-yazi">' + A.metin(b.ozet) + '</div>' +
      '<section class="kosullar" id="kosullar"><h2>Zemin: düşünce hangi toprakta bitti?</h2><div class="kosul-ag">' + Object.keys(kosAd).map(function (k) { return '<div class="kosul"><h3>' + kosAd[k] + '</h3><p>' + A.satir(b.kosullar[k]) + '</p></div>'; }).join('') + '</div></section>' +
      '<aside class="sahne-an"><h3>Bir an: ' + b.sahne.yer + '</h3>' + A.metin(b.sahne.m) + '<p class="canlandirma">Canlandırma. Tarihsel koşullar gerçek, ayrıntılar kurgu.</p></aside>' + g +
      '<section class="serit" id="serit"><h2>Paralel zaman</h2><p class="serit-not"><span>Dünyada olanlar</span><span>Düşüncede olanlar</span></p><ol>' + b.serit.map(function (s) { return '<li class="' + s[1] + '"><span class="yy">' + s[0] + '</span><p>' + A.satir(s[2]) + '</p></li>'; }).join('') + '</ol></section>' +
      '<section class="rivayet" id="rivayet"><h2>Rivayet mi, bilgi mi?</h2><dl>' + b.rivayet.map(function (r) { return '<div><dt>' + A.satir(r[0]) + '</dt><dd>' + A.satir(r[1]) + '</dd></div>'; }).join('') + '</dl></section>' +
      '<section class="yazi iz" id="iz"><h2>Bıraktığı iz</h2>' + A.metin(b.iz) + '</section>' +
      '<section class="kisiler"><h2>Bu bölümün insanları</h2><div class="haplar">' + b.kisiler.map(function (i) { return A.kisiDugme(i, A.omur(A.dusunurler[i])); }).join('') + '</div></section>' +
      '<section class="yokla-b" id="yokla"><h2>Kendini yokla</h2><div class="g-yokla"></div></section>' +
      '<aside class="dusun"><h2>Düşünmek için</h2><p>' + A.satir(b.dusun) + '</p></aside>' +
      '<section class="oku"><h2>Kendisinden oku</h2><ul>' + b.oku.map(function (o) { return '<li>' + A.satir(o) + '</li>'; }).join('') + '</ul><p class="kaynak-iz">Kaynak kitaplarda: ' + b.kaynak + '</p></section>' +
      '<p class="okudum"><button type="button" class="dugme" id="okudum" aria-pressed="' + (oku.indexOf(b.no) > -1) + '"></button></p>' +
      '<nav class="komsu" aria-label="Bölümler arası gezinme">' + (on ? '<a class="k' + on.kisim + '" href="#/bolum/' + on.no + '"><span>Önceki bölüm</span><strong>' + on.baslik + '</strong></a>' : '<span></span>') + (so ? '<a class="k' + so.kisim + '" href="#/bolum/' + so.no + '"><span>Sonraki bölüm</span><strong>' + so.baslik + '</strong></a>' : '<a class="k1" href="#/"><span>Atlasın sonu</span><strong>Haritaya dön</strong></a>') + '</nav></div></div></article>';

    A.haritaCiz($('.kapak-harita'), { gorunum: b.harita.gorunum, sehirler: b.harita.sehirler.map(function (s) { return { ad: s[0], lat: s[1], lon: s[2], yon: s[3], buyuk: s[4] }; }) });
    [].forEach.call(kok.querySelectorAll('.g-kap'), function (k) { var v = b.govde[+k.dataset.g]; if (!A.gorsel[v.g]) { console.error('Bilinmeyen görsel: ' + v.g); return; } A.gorsel[v.g](v, k); });
    A.gorsel.yokla(b.yokla, $('.g-yokla'));

    var dt = $('.icindekiler details'), genis = matchMedia('(min-width: 1080px)');
    var ayar = function () { dt.open = genis.matches; }; ayar(); if (genis.addEventListener) { genis.addEventListener('change', ayar); A.temizlik.push(function () { genis.removeEventListener('change', ayar); }); }
    dt.addEventListener('click', function (e) { var a = e.target.closest('[data-hedef]'); if (!a) return; e.preventDefault(); if (!genis.matches) dt.open = false; var h = document.getElementById(a.dataset.hedef); h.scrollIntoView({ behavior: A.azHareket() ? 'auto' : 'smooth' }); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); });
    if (window.IntersectionObserver) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) [].forEach.call(dt.querySelectorAll('a'), function (a) { a.classList.toggle('burada', a.dataset.hedef === e.target.id); }); }); }, { rootMargin: '-15% 0px -75% 0px' });
      bas.forEach(function (x) { var e = document.getElementById(x[0]); if (e) io.observe(e); }); A.temizlik.push(function () { io.disconnect(); });
    }
    var od = $('#okudum'); function yz() { od.textContent = od.getAttribute('aria-pressed') === 'true' ? 'Okundu olarak işaretli' : 'Okudum olarak işaretle'; } yz();
    od.addEventListener('click', function () { var v = od.getAttribute('aria-pressed') !== 'true', l = A.sakla.al('okunan', []).filter(function (x) { return x !== b.no; }); if (v) l.push(b.no); A.sakla.koy('okunan', l); od.setAttribute('aria-pressed', v); yz(); });
    A.sakla.koy('son', b.no);
  }

  /* ---------- Yönlendirme ---------- */
  var ilk = true;
  A.yolYaz = function (h) { try { history.replaceState(null, '', h); } catch (e) {} };
  function yol() {
    var p = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent), ad = p[0] || 'harita';
    A.temizle(); balonKapat(); menu(false); if ($('#arama').open) $('#arama').close();
    kok.className = 'sayfa-' + ad; var b = null;
    if (ad === 'bolum' && (b = A.bolumNo(p[1]))) bolumSayfa(b);
    else if (A.sayfalar[ad]) A.sayfalar[ad](kok, p[1]);
    else { ad = 'yok'; kok.innerHTML = '<header class="sayfa-bas"><h1>Bu sayfa haritada yok</h1><p>Bağlantı eksik ya da değişmiş olabilir. <a href="#/bolumler">Bölümlere</a> bakabilir ya da <a href="#/">haritadan</a> başlayabilirsin.</p></header>'; }
    [].forEach.call(document.querySelectorAll('.gezinme a'), function (a) { var s = a.dataset.yol === (ad === 'bolum' ? 'bolumler' : ad); if (s) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var h = kok.querySelector('h1'); document.title = (ad === 'harita' ? '' : (h ? h.textContent + ' | ' : '')) + 'Düşünce Atlası';
    window.scrollTo(0, 0); if (!ilk) kok.focus({ preventScroll: true }); ilk = false; ilerle();
  }
  addEventListener('hashchange', function () { if (/^#\//.test(location.hash) || !location.hash) yol(); });
  $('#atla').addEventListener('click', function (e) { e.preventDefault(); kok.focus(); });

  /* ---------- Okuma ilerlemesi ---------- */
  var cb = $('#ilerleme span'), bekle = false;
  function ilerle() { var m = html.scrollHeight - innerHeight; cb.style.transform = 'scaleX(' + (/^#\/bolum\//.test(location.hash) && m > 0 ? Math.min(1, scrollY / m) : 0) + ')'; bekle = false; }
  addEventListener('scroll', function () { if (!bekle) { bekle = true; requestAnimationFrame(ilerle); } }, { passive: true });

  /* ---------- Balon: sözlük ve düşünür açıklamaları ---------- */
  var balon = $('#balon'), sahip = null;
  function balonKapat() { balon.hidden = true; if (sahip) sahip.removeAttribute('aria-expanded'); sahip = null; }
  function balonAc(d, h) {
    if (sahip === d) return balonKapat();
    balonKapat(); sahip = d; d.setAttribute('aria-expanded', 'true'); balon.innerHTML = h + '<button type="button" class="kapat" aria-label="Kapat">✕</button>'; balon.hidden = false;
    var r = d.getBoundingClientRect(), w = balon.offsetWidth, y = balon.offsetHeight, l = Math.max(12, Math.min(r.left, html.clientWidth - w - 12));
    var t = r.bottom + 8; if (t + y > innerHeight - 10 && r.top - y - 8 > 60) t = r.top - y - 8;
    balon.style.left = l + scrollX + 'px'; balon.style.top = t + scrollY + 'px';
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-terim]'), k = e.target.closest('[data-kisi]');
    if (t) { var s = A.sozluk[t.dataset.terim]; if (s) balonAc(t, '<h4>' + s.ad + '</h4>' + (s.kok ? '<p class="b-alt">' + s.kok + '</p>' : '') + '<p>' + A.duz(s.m) + '</p>'); return; }
    if (k) { var i = k.dataset.kisi, p = A.dusunurler[i]; if (p) balonAc(k, '<h4>' + p.ad + '</h4><p class="b-alt">' + A.omur(p) + ', ' + p.yer + '</p><p>' + A.duz(p.oz) + '</p><p class="b-bag"><a href="#/bolum/' + p.b + '">' + p.b + '. bölüm</a><a href="#/ag/' + i + '">Etki ağı</a></p>'); return; }
    if (e.target.closest('.balon .kapat') || !e.target.closest('.balon')) balonKapat();
  });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.terim, .kisi')) { e.preventDefault(); e.target.click(); } });
  var sonEn = innerWidth; addEventListener('resize', function () { if (innerWidth !== sonEn) { sonEn = innerWidth; balonKapat(); } });

  /* ---------- Menü, tema, yazı boyu ---------- */
  var mb = $('#menu'), gz = $('#gezinme');
  function menu(a) { gz.classList.toggle('acik', a); mb.setAttribute('aria-expanded', a); mb.setAttribute('aria-label', a ? 'Menüyü kapat' : 'Menüyü aç'); }
  mb.addEventListener('click', function () { menu(!gz.classList.contains('acik')); });
  $('#tema').addEventListener('click', function () { var t = html.getAttribute('data-tema') === 'koyu' ? 'acik' : 'koyu'; html.setAttribute('data-tema', t); A.sakla.koy('tema', t); });
  function yazi(d) { var o = parseFloat(getComputedStyle(html).getPropertyValue('--olcek')) || 1; o = Math.round(Math.max(0.8, Math.min(1.5, o + d)) * 10) / 10; html.style.setProperty('--olcek', o); A.sakla.koy('yazi', String(o)); $('#yazi-kucult').disabled = o <= 0.8; $('#yazi-buyut').disabled = o >= 1.5; }
  $('#yazi-kucult').addEventListener('click', function () { yazi(-0.1); }); $('#yazi-buyut').addEventListener('click', function () { yazi(0.1); });

  /* ---------- Arama ---------- */
  var ar = $('#arama'), ak = $('#arama-kutu'), as = $('#arama-sonuc'), dizin = null;
  function kur() {
    dizin = [];
    A.bolumler.forEach(function (b) {
      dizin.push({ t: 'Bölüm', b: b.baslik, m: b.alt + ' ' + A.duz(b.ozet), u: '#/bolum/' + b.no, p: 5 });
      b.govde.forEach(function (x) { if (x.h) dizin.push({ t: b.no + '. bölüm', b: A.duz(x.b || b.baslik), m: A.duz(x.h), u: '#/bolum/' + b.no, p: 2 }); else if (x.g) dizin.push({ t: b.no + '. bölüm, görsel', b: A.duz(x.baslik), m: A.duz(x.not || ''), u: '#/bolum/' + b.no, p: 2 }); });
      dizin.push({ t: b.no + '. bölüm, zemin', b: b.baslik + ': dönemin koşulları', m: Object.keys(b.kosullar).map(function (k) { return A.duz(b.kosullar[k]); }).join(' '), u: '#/bolum/' + b.no, p: 1 });
    });
    Object.keys(A.dusunurler).forEach(function (i) { var p = A.dusunurler[i]; dizin.push({ t: 'Düşünür', b: p.ad, m: p.yer + '. ' + p.okul + '. ' + A.duz(p.oz), u: '#/ag/' + i, p: 6 }); });
    Object.keys(A.sozluk).forEach(function (i) { dizin.push({ t: 'Sözlük', b: A.sozluk[i].ad, m: A.duz(A.sozluk[i].m), u: '#/sozluk/' + i, p: 4 }); });
    A.kavramlar.forEach(function (k) { dizin.push({ t: 'Kavram', b: k.ad, m: A.duz(k.soru), u: '#/kavramlar/' + k.id, p: 5 }); });
    dizin.forEach(function (d) { d.sb = A.sade(d.b); d.sm = A.sade(d.m); });
  }
  function ara() {
    var q = A.sade(ak.value).trim(); if (!dizin) kur();
    if (q.length < 2) { as.innerHTML = '<p class="ipucu">En az iki harf yaz. Örneğin: ' + ['tümeller', 'Bağdat', 'özgürlük', 'veba'].map(function (x) { return '<button type="button" data-ara="' + x + '">' + x + '</button>'; }).join(' ') + '</p>'; return; }
    var ks = q.split(/\s+/), l = [];
    dizin.forEach(function (d) { var pu = 0; for (var i = 0; i < ks.length; i++) { var a = d.sb.indexOf(ks[i]), c = d.sm.indexOf(ks[i]); if (a < 0 && c < 0) return; pu += a === 0 ? 30 : a > 0 ? 15 : 3; } l.push([pu + d.p, d]); });
    l.sort(function (a, b) { return b[0] - a[0]; });
    as.innerHTML = l.length ? '<p class="ipucu">' + l.length + ' sonuç' + (l.length > 40 ? ', ilk 40 tanesi gösteriliyor' : '') + '</p><ul>' + l.slice(0, 40).map(function (x) {
      var d = x[1], c = d.sm.indexOf(ks[0]), m = c > 60 ? '…' + d.m.slice(c - 45, c + 95) : d.m.slice(0, 140); return '<li><a href="' + d.u + '"><span class="a-tur">' + d.t + '</span><strong>' + d.b + '</strong><span>' + A.kacis(m) + (d.m.length > 140 ? '…' : '') + '</span></a></li>'; }).join('') + '</ul>' : '<p class="ipucu">“' + A.kacis(ak.value) + '” için sonuç yok. Daha kısa yazmayı ya da eki atmayı dene.</p>';
  }
  function araAc() { if (ar.showModal) ar.showModal(); else ar.setAttribute('open', ''); ara(); ak.focus(); ak.select(); }
  $('#ara-ac').addEventListener('click', araAc); ak.addEventListener('input', ara);
  as.addEventListener('click', function (e) { var b = e.target.closest('[data-ara]'); if (b) { ak.value = b.dataset.ara; ara(); ak.focus(); } else if (e.target.closest('a')) ar.close(); });
  ar.addEventListener('click', function (e) { if (e.target === ar) ar.close(); });
  ak.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); ar.close(); } if (e.key === 'Enter') { e.preventDefault(); var a = as.querySelector('a'); if (a) { ar.close(); location.hash = a.getAttribute('href'); } } });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') { balonKapat(); menu(false); } if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName) && !ar.open) { e.preventDefault(); araAc(); } });

  yazi(0); yol();
})(ATLAS);
