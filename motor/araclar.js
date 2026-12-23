/* Düşünce Atlası — atlas sayfaları: harita, bölümler, çizelge, ağ, kavramlar, karşılaştırma, dizin, sözlük */
(function (A) {
  'use strict';
  var S = A.satir, Y = A.sayfalar = {}, P = A.dusunurler;
  var ids = Object.keys(P);
  A.kisimOf = function (id) { var b = A.bolumNo(P[id].b); return b ? b.kisim : 1; };
  var kisiDugme = function (id, ek) { return '<button type="button" class="kisi-hap k' + A.kisimOf(id) + '" data-kisi="' + id + '">' + P[id].ad + (ek ? ' <span>' + ek + '</span>' : '') + '</button>'; };
  A.kisiDugme = kisiDugme;
  var bas = function (b, m) { return '<header class="sayfa-bas"><h1>' + b + '</h1><p>' + m + '</p></header>'; };

  /* ---------- Açılış: yıl kaydırmalı düşünce haritası ---------- */
  Y.harita = function (kok) {
    var oku = A.sakla.al('okunan', []), son = A.sakla.al('son', 0), sb = son && A.bolumNo(son);
    kok.innerHTML = '<section class="acilis"><div class="acilis-bas"><h1>Düşünce Atlası</h1><p>Her düşünce bir yerde ve bir zamanda doğdu. Yılı kaydır; o yıl kimler yaşıyordu, dünya ne haldeydi, gör.</p>' +
      (sb ? '<p class="devam"><a class="dugme" href="#/bolum/' + son + '">Kaldığın yer: ' + son + '. ' + sb.baslik + '</a></p>' : '<p class="devam"><a class="dugme" href="#/bolum/1">İlk bölümden başla</a></p>') + '</div>' +
      '<div class="masa"><div class="masa-harita"></div><aside class="masa-yan"><p class="yil" id="yil-yazi"></p><h2 id="durum-b"></h2><p id="durum-m"></p><p id="durum-bag"></p><div id="yasayan"></div></aside>' +
      '<div class="masa-alt"><button type="button" class="arac" id="oynat" aria-label="Yılları ilerlet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8Z"/></svg></button><div class="yil-ray"><input type="range" id="yil" min="-620" max="2020" step="5" aria-label="Yıl"><div class="ray-isaret" aria-hidden="true"></div></div><div class="gorunum-sec"></div></div></div></section>' +
      '<section class="kisimlar"><h2>Beş kısım, yirmi dört bölüm</h2><p class="giris">Fiziki haritalarda renk yüksekliği gösterir; burada çağı gösterir. Bir rengi nerede görürsen gör, aynı döneme aittir.</p>' + bolumListesi(oku) + '</section>' +
      '<section class="kapilar"><h2>Atlasa başka kapılardan gir</h2><div class="kapi-ag">' +
      [['cizelge', 'Zaman çizelgesi', 'Savaşlar, buluşlar ve düşünürler aynı eksende.'], ['ag', 'Etki ağı', 'Kim kimden beslendi, kim kime karşı çıktı?'], ['kavramlar', 'Kavramların evrimi', 'Özgürlük, adalet, ruh: aynı sözcük, değişen anlam.'], ['karsilastir', 'Karşılaştırma masası', 'Üç düşünürü yan yana koy, aynı beş soruyu sor.']].map(function (k) { return '<a href="#/' + k[0] + '"><strong>' + k[1] + '</strong><span>' + k[2] + '</span></a>'; }).join('') + '</div></section>';
    var mk = kok.querySelector('.masa-harita'), sr = kok.querySelector('#yil'), secili = null, zam = 0;
    var dar = window.innerWidth < 700, gor = [['Eski Dünya', 'eski'], ['Akdeniz', 'akdeniz'], ['Avrupa', 'avrupa'], ['Asya', 'asya'], ['Dünya', 'dunya']], ilk = dar ? 1 : 0;
    var h = A.haritaCiz(mk, { gorunum: gor[ilk][1], tikla: function (i, s) { secili = secili === s.ad ? null : s.ad; ciz(); } });
    A.dugmeler(kok.querySelector('.gorunum-sec'), gor.map(function (g) { return g[0]; }), function (i) { h.gorunum(gor[i][1]); ciz(); }, ilk, 'Harita görünümü');
    kok.querySelector('.ray-isaret').innerHTML = [-600, -300, 0, 300, 600, 900, 1200, 1500, 1800].map(function (y) { return '<span style="left:' + ((y + 620) / 2640 * 100) + '%">' + (y ? A.yilYaz(y) : 'Milat') + '</span>'; }).join('');
    function ciz() {
      var y = +sr.value; if (y === 0) y = 1;
      var ya = ids.filter(function (i) { var p = P[i]; return y >= p.d + 20 && y <= (p.o == null ? 2020 : p.o); }), sh = {};
      ya.forEach(function (i) { var p = P[i]; (sh[p.yer] = sh[p.yer] || { ad: p.yer, lat: p.lat, lon: p.lon, sayi: 0, kk: [] }).sayi++; sh[p.yer].kk.push(i); });
      var l = Object.keys(sh).map(function (k) { return sh[k]; }).sort(function (a, b) { return b.sayi - a.sayi; }); l.forEach(function (s) { s.buyuk = s.sayi > 1; });
      if (secili && !sh[secili]) secili = null;
      h.sehirler(l); if (secili) h.vurgula([l.indexOf(sh[secili])]);
      kok.querySelector('#yil-yazi').textContent = A.yilYaz(y);
      var d = A.durumlar.filter(function (d) { return y >= d.y[0] && y < d.y[1]; })[0] || A.durumlar[A.durumlar.length - 1];
      kok.querySelector('#durum-b').textContent = d.b; kok.querySelector('#durum-m').textContent = d.m;
      kok.querySelector('#durum-bag').innerHTML = '<a href="#/bolum/' + d.bolum + '">Bu dönemi oku: ' + (A.bolumNo(d.bolum) || {}).baslik + '</a>';
      var gos = secili ? sh[secili].kk : ya;
      kok.querySelector('#yasayan').innerHTML = '<h3>' + (secili ? secili + ' ve çevresinde' : ya.length ? 'Bu yıl yaşayanlar (yirmi yaşından büyükler)' : 'Atlasta bu yıl için kayıtlı düşünür yok') + '</h3><div class="haplar">' + gos.map(function (i) { return kisiDugme(i); }).join('') + '</div>';
      sr.setAttribute('aria-valuetext', A.yilYaz(y));
    }
    sr.addEventListener('input', function () { secili = null; ciz(); });
    var ob = kok.querySelector('#oynat');
    function dur() { clearInterval(zam); zam = 0; ob.classList.remove('calisiyor'); ob.setAttribute('aria-label', 'Yılları ilerlet'); ob.querySelector('path').setAttribute('d', 'M7 4v16l13-8Z'); }
    ob.addEventListener('click', function () { if (zam) return dur(); if (+sr.value >= 2015) sr.value = -620; ob.classList.add('calisiyor'); ob.setAttribute('aria-label', 'Durdur'); ob.querySelector('path').setAttribute('d', 'M6 4h4v16H6ZM14 4h4v16h-4Z'); zam = setInterval(function () { sr.value = +sr.value + 10; secili = null; ciz(); if (+sr.value >= 2020) dur(); }, 260); });
    A.temizlik.push(dur);
    sr.value = A.sakla.al('yil', -400); sr.addEventListener('change', function () { A.sakla.koy('yil', +sr.value); }); ciz();
  };

  function bolumListesi(oku) {
    return A.kisimlar.map(function (k) {
      return '<div class="kisim k' + k.no + '"><div class="kisim-bas"><h3>' + k.ad + '</h3><p class="kisim-yil">' + k.yil + '</p><p>' + k.oz + '</p></div><ol>' + A.bolumler.filter(function (b) { return b.kisim === k.no; }).map(function (b) {
        return '<li><a href="#/bolum/' + b.no + '"><span class="no">' + b.no + '</span><span class="ad"><strong>' + b.baslik + '</strong><span>' + b.alt + '</span></span><span class="yy">' + b.yilYazi + '</span>' + (oku.indexOf(b.no) > -1 ? '<span class="okundu">okundu</span>' : '') + '</a></li>'; }).join('') + '</ol></div>'; }).join('');
  }
  Y.bolumler = function (kok) {
    var o = A.sakla.al('okunan', []);
    kok.innerHTML = bas('Bölümler', 'Sırayla okuyabilir, istediğin yerden girebilirsin. Her bölüm kendi içinde bütündür ve öncekilerle sonrakilere bağlanır.' + (o.length ? ' Şimdiye dek ' + o.length + ' bölüm bitirdin.' : '')) + '<section class="kisimlar">' + bolumListesi(o) + '</section>';
  };

  /* ---------- Zaman çizelgesi ---------- */
  Y.cizelge = function (kok) {
    var A0 = -800, B0 = 2030, z = 1, olc = [0.45, 1, 2, 4], filt = 0;
    kok.innerHTML = bas('Zaman çizelgesi', 'Üstte dünyada olup bitenler, altta düşünürlerin ömürleri. Bir çubuğa dokun, kim olduğunu gör. Yana kaydırarak yüzyıllar arasında gez, yakınlaştıkça daha çok olay belirir.') +
      '<div class="cizelge-arac"><div class="yakin"></div><div class="suz"></div></div><div class="cizelge" tabindex="0" role="region" aria-label="Yatay zaman çizelgesi"><div class="cz-ic"></div></div><ul class="renkler">' + A.kisimlar.map(function (k) { return '<li class="k' + k.no + '">' + k.ad + '</li>'; }).join('') + '</ul>';
    var kay = kok.querySelector('.cizelge'), ic = kok.querySelector('.cz-ic');
    A.dugmeler(kok.querySelector('.yakin'), ['Kuşbakışı', 'Yüzyıl', 'Kuşak', 'Yakın plan'], function (i) { var o = (kay.scrollLeft + kay.clientWidth / 2) / olc[z]; z = i; ciz(); kay.scrollLeft = o * olc[z] - kay.clientWidth / 2; }, z, 'Yakınlık');
    A.dugmeler(kok.querySelector('.suz'), [['Antik', -640], ['Orta Çağ', 760], ['Erken modern', 1440], ['19. yüzyıl', 1770], ['20. yüzyıl', 1880]].map(function (g) { return g[0]; }), function (i) { kay.scrollLeft = ([-640, 760, 1440, 1770, 1880][i] - A0) * olc[z] - 30; }, -1, 'Döneme git');
    function dizle(l, gen) { var r = []; l.forEach(function (o) { var k = 0; while (r[k] != null && r[k] > o.x) k++; r[k] = o.x + gen(o); o.r = k; }); return r.length; }
    function ciz() {
      var o = olc[z], h = '', i, st = z === 0 ? 200 : z === 1 ? 100 : z === 2 ? 50 : 25;
      for (i = -800; i <= 2025; i += st) h += '<span class="cz-yil" style="left:' + (i - A0) * o + 'px">' + (i ? A.yilYaz(i) : 'Milat') + '</span>';
      var fs = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
      var rh = 27 * fs, y0 = 38 * fs, n1 = 5, dolu = [];
      /* Önce önemli olaylar yerleşir; beş satıra sığmayanlar yakınlaşınca görünür */
      var ol = A.olaylar.slice().sort(function (a, b) { return (b.b || 0) - (a.b || 0) || a.y - b.y; }).map(function (e) { return { e: e, x: (e.y - A0) * o, w: (Math.min(32, e.m.length) * 7.4 + 26) * fs }; }).filter(function (e) {
        for (var k = 0; k < n1; k++) { var s = dolu[k] = dolu[k] || []; if (!s.some(function (q) { return e.x < q[1] && e.x + e.w > q[0]; })) { s.push([e.x, e.x + e.w]); e.r = k; return true; } } return false;
      });
      ol.forEach(function (e) { h += '<span class="cz-olay tur-' + e.e.t + '" style="left:' + e.x + 'px;top:' + (y0 + e.r * rh) + 'px" title="' + A.kacis(A.yilYaz(e.e.y) + ': ' + e.e.m) + '">' + e.e.m + '</span>'; });
      var y1 = y0 + n1 * rh + 22 * fs;
      var kl = ids.map(function (i) { return { i: i, x: (P[i].d - A0) * o, w: ((P[i].o == null ? 2025 : P[i].o) - P[i].d) * o }; }).sort(function (a, b) { return a.x - b.x; });
      var n2 = dizle(kl, function (k) { return Math.max(k.w, (P[k.i].ad.length * 7.6 + 20) * fs) + 5; });
      kl.forEach(function (k) { h += '<button type="button" class="cz-kisi k' + A.kisimOf(k.i) + '" data-kisi="' + k.i + '" style="left:' + k.x + 'px;top:' + (y1 + k.r * rh) + 'px"><i style="width:' + Math.max(3, k.w) + 'px"></i><span>' + P[k.i].ad + '</span></button>'; });
      ic.style.width = (B0 - A0) * o + 120 + 'px'; ic.style.height = y1 + n2 * rh + 20 + 'px'; ic.style.setProperty('--adim', st * o + 'px'); ic.innerHTML = '<div class="cz-ayrac" style="top:' + (y1 - 14 * fs) + 'px"></div>' + h;
    }
    ciz(); kay.scrollLeft = (-640 - A0) * olc[z];
  };

  /* ---------- Etki ağı ---------- */
  Y.ag = function (kok, par) {
    var etk = {}, kars = {}; ids.forEach(function (i) { etk[i] = []; kars[i] = []; });
    ids.forEach(function (i) { (P[i].etk || []).forEach(function (j) { if (etk[j]) etk[j].push(i); }); (P[i].kars || []).forEach(function (j) { if (kars[j]) kars[j].push(i); }); });
    kok.innerHTML = bas('Etki ağı', 'Her nokta bir düşünür, soldan sağa zaman akıyor. Bir düşünür seç: solda beslendiği kaynaklar, sağda bıraktığı izler, altta karşı çıktıkları görünür.') +
      '<div class="ag-genel" aria-hidden="true"></div><div class="ag-sec"><label>Düşünür <select>' + ids.slice().sort(function (a, b) { return P[a].ad.localeCompare(P[b].ad, 'tr'); }).map(function (i) { return '<option value="' + i + '">' + P[i].ad + '</option>'; }).join('') + '</select></label></div><div class="ag-odak"></div>';
    var gen = kok.querySelector('.ag-genel'), od = kok.querySelector('.ag-odak'), se = kok.querySelector('select');
    /* Genel görünüş: x = doğum sırası, y = bölüm içindeki sıra */
    var sira = ids.slice().sort(function (a, b) { return P[a].d - P[b].d; }), W = 1000, H = 300, k = {};
    sira.forEach(function (i, n) { k[i] = [16 + n / (sira.length - 1) * (W - 32), 40 + ((n * 97) % 220)]; });
    var c = ''; ids.forEach(function (i) { (P[i].etk || []).forEach(function (j) { if (k[j]) c += cz(j, i, 'e'); }); (P[i].kars || []).forEach(function (j) { if (k[j]) c += cz(j, i, 'k'); }); });
    function cz(a, b, t) { var p = k[a], q = k[b]; return '<path class="' + t + '" data-a="' + a + '" data-b="' + b + '" d="M' + p[0].toFixed(1) + ' ' + p[1] + 'C' + ((p[0] * 2 + q[0]) / 3).toFixed(1) + ' ' + (p[1] - 34) + ' ' + ((p[0] + q[0] * 2) / 3).toFixed(1) + ' ' + (q[1] - 34) + ' ' + q[0].toFixed(1) + ' ' + q[1] + '"/>'; }
    gen.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '">' + c + ids.map(function (i) { return '<circle class="k' + A.kisimOf(i) + '" data-i="' + i + '" cx="' + k[i][0].toFixed(1) + '" cy="' + k[i][1] + '" r="6"><title>' + P[i].ad + '</title></circle>'; }).join('') + '</svg>';
    gen.addEventListener('click', function (e) { var n = e.target.closest('circle'); if (n) git(n.dataset.i); });
    function kol(b, l, bos) { return '<div class="ag-kol"><h3>' + b + '</h3>' + (l.length ? l.map(function (i) { return '<button type="button" class="ag-kisi k' + A.kisimOf(i) + '" data-git="' + i + '"><strong>' + P[i].ad + '</strong><span>' + A.omur(P[i]) + '</span></button>'; }).join('') : '<p class="bosluk">' + bos + '</p>') + '</div>'; }
    function git(i) {
      var p = P[i]; se.value = i;
      od.innerHTML = '<div class="ag-uc">' + kol('Beslendikleri', p.etk || [], 'Atlasta kayıtlı bir öncülü yok.') + '<div class="ag-merkez k' + A.kisimOf(i) + '"><h2>' + p.ad + '</h2><p class="omur">' + A.omur(p) + ', ' + p.yer + '</p><p>' + S(p.oz) + '</p><a class="dugme" href="#/bolum/' + p.b + '">' + p.b + '. bölümde oku</a></div>' + kol('Beslediği düşünürler', etk[i], 'Atlasta kayıtlı bir izleyicisi yok.') + '</div>' +
        ((p.kars || []).length || kars[i].length ? '<div class="ag-iki">' + kol('Karşı çıktıkları', p.kars || [], 'Kayıtlı bir karşı çıkış yok.') + kol('Ona karşı çıkanlar', kars[i], 'Kayıtlı bir itiraz yok.') + '</div>' : '');
      [].forEach.call(gen.querySelectorAll('path'), function (x) { x.classList.toggle('acik', x.dataset.a === i || x.dataset.b === i); });
      [].forEach.call(gen.querySelectorAll('circle'), function (x) { x.classList.toggle('secili', x.dataset.i === i); });
      if (A.yolYaz) A.yolYaz('#/ag/' + i);
    }
    od.addEventListener('click', function (e) { var b = e.target.closest('[data-git]'); if (b) git(b.dataset.git); });
    se.addEventListener('change', function () { git(se.value); });
    git(par && P[par] ? par : 'aristoteles');
  };

  /* ---------- Kavramların evrimi ---------- */
  Y.kavramlar = function (kok, par) {
    kok.innerHTML = bas('Kavramların evrimi', 'Bir sözcük iki bin yıl boyunca aynı kalabilir, anlamı kalmaz. Bir kavram seç ve yüzyıllar boyunca nasıl el değiştirdiğini izle.') + '<div class="kv-sec"></div><article class="kv"></article>';
    var l = A.kavramlar, ilk = Math.max(0, l.map(function (x) { return x.id; }).indexOf(par)), a = kok.querySelector('.kv');
    A.dugmeler(kok.querySelector('.kv-sec'), l.map(function (x) { return x.ad; }), git, ilk, 'Kavram seç');
    function git(i) {
      var k = l[i];
      a.innerHTML = '<h2>' + k.ad + '</h2><p class="kv-soru">' + S(k.soru) + '</p><ol>' + k.duraklar.map(function (d) {
        var p = P[d.k]; return '<li class="k' + A.kisimOf(d.k) + '"><span class="yy">' + (d.y || A.omur(p)) + '</span><div>' + kisiDugme(d.k) + '<p class="tanim">' + S(d.m) + '</p>' + (d.d ? '<p class="donus">' + S(d.d) + '</p>' : '') + '</div></li>'; }).join('') + '</ol><p class="kv-son">' + S(k.sonuc) + '</p>';
      if (A.yolYaz) A.yolYaz('#/kavramlar/' + k.id);
    }
    git(ilk);
  };

  /* ---------- Karşılaştırma masası ---------- */
  Y.karsilastir = function (kok) {
    var K = A.karsilastirma, kl = Object.keys(K.kisiler), sec = A.sakla.al('kars', ['platon', 'farabi', 'marx']).filter(function (i) { return K.kisiler[i]; });
    while (sec.length < 3) sec.push(kl[sec.length]);
    kok.innerHTML = bas('Karşılaştırma masası', 'Üç düşünürü yan yana koy ve hepsine aynı beş soruyu sor. Yüzyıllar arayla yaşamış insanlar böyle bir masada ilk kez tartışabilir.') + '<p class="hazir"></p><div class="ks"></div>';
    var hz = [['İdeal devlet', ['platon', 'farabi', 'marx']], ['Bilginin kaynağı', ['descartes', 'locke', 'kant']], ['Özgürlük', ['epiktetos', 'rousseau', 'sartre']], ['İnanç ve akıl', ['gazzali', 'ibnrusd', 'aquinas']], ['İktidar', ['machiavelli', 'hobbes', 'foucault']], ['İyi yaşam', ['epikuros', 'konfucyus', 'mill']]];
    kok.querySelector('.hazir').innerHTML = '<span>Hazır masalar:</span> ' + hz.map(function (h, i) { return '<button type="button" data-h="' + i + '">' + h[0] + '</button>'; }).join('');
    kok.querySelector('.hazir').addEventListener('click', function (e) { var b = e.target.closest('[data-h]'); if (b) { sec = hz[+b.dataset.h][1].slice(); ciz(); } });
    var d = kok.querySelector('.ks');
    function ciz() {
      A.sakla.koy('kars', sec);
      d.innerHTML = '<div class="ks-bas">' + sec.map(function (i, n) { return '<div class="k' + A.kisimOf(i) + '"><label><span class="gizli">' + (n + 1) + '. düşünür</span><select data-n="' + n + '">' + kl.map(function (j) { return '<option value="' + j + '"' + (i === j ? ' selected' : '') + '>' + P[j].ad + '</option>'; }).join('') + '</select></label><p>' + A.omur(P[i]) + ', ' + P[i].yer + '</p></div>'; }).join('') + '</div>' +
        K.sorular.map(function (q, r) { return '<section><h2>' + q + '</h2><div class="ks-sira">' + sec.map(function (i) { return '<div class="k' + A.kisimOf(i) + '"><strong>' + P[i].ad + '</strong><p>' + S(K.kisiler[i][r]) + '</p></div>'; }).join('') + '</div></section>'; }).join('');
    }
    d.addEventListener('change', function (e) { var s = e.target.closest('select'); if (s) { sec[+s.dataset.n] = s.value; ciz(); d.querySelectorAll('select')[+s.dataset.n].focus(); } });
    ciz();
  };

  /* ---------- Düşünürler dizini ---------- */
  Y.dusunurler = function (kok) {
    var kis = 0, ara = '';
    kok.innerHTML = bas('Düşünürler', 'Atlasta adı geçen ' + ids.length + ' düşünür, doğum tarihine göre sıralı. “y.” işareti tarihin yaklaşık olduğunu gösterir.') + '<div class="dz-arac"><div class="dz-kis"></div><input type="search" placeholder="Ad, şehir ya da okul yaz" aria-label="Düşünürlerde ara"></div><div class="dz"></div>';
    A.dugmeler(kok.querySelector('.dz-kis'), ['Hepsi'].concat(A.kisimlar.map(function (k) { return k.ad; })), function (i) { kis = i; ciz(); }, 0, 'Döneme göre süz');
    var d = kok.querySelector('.dz');
    kok.querySelector('input').addEventListener('input', function (e) { ara = A.sade(e.target.value); ciz(); });
    function ciz() {
      var l = ids.filter(function (i) { var p = P[i]; return (!kis || A.kisimOf(i) === kis) && (!ara || A.sade(p.ad + ' ' + p.yer + ' ' + p.okul).indexOf(ara) > -1); }).sort(function (a, b) { return P[a].d - P[b].d; });
      d.innerHTML = l.length ? '<ul>' + l.map(function (i) { var p = P[i]; return '<li class="k' + A.kisimOf(i) + '"><div class="dz-bas"><h2>' + p.ad + '</h2><p>' + A.omur(p) + '</p></div><p class="dz-okul">' + p.yer + '. ' + p.okul + '</p><p>' + S(p.oz) + '</p><p class="dz-bag"><a href="#/bolum/' + p.b + '">' + p.b + '. bölüm</a><a href="#/ag/' + i + '">Etki ağında göster</a></p></li>'; }).join('') + '</ul>' : '<p class="bos">Bu aramaya uyan düşünür yok. Daha kısa bir sözcük dene ya da süzgeci “Hepsi”ye al.</p>';
    } ciz();
  };

  /* ---------- Sözlük ---------- */
  Y.sozluk = function (kok, par) {
    var t = Object.keys(A.sozluk).sort(function (a, b) { return A.sozluk[a].ad.localeCompare(A.sozluk[b].ad, 'tr'); });
    kok.innerHTML = bas('Sözlük', t.length + ' kavram, kısa ve yalın açıklamalarla. Bölümlerde altı noktalı sözcüklere dokununca da aynı açıklama açılır.') + '<div class="dz-arac"><input type="search" placeholder="Kavram ara" aria-label="Sözlükte ara"></div><dl class="sz"></dl>';
    var d = kok.querySelector('.sz');
    function ciz(a) { var l = t.filter(function (k) { return !a || A.sade(A.sozluk[k].ad + ' ' + A.sozluk[k].m).indexOf(a) > -1; }), h = ''; d.innerHTML = l.map(function (k) { var x = A.sozluk[k], c = x.ad.charAt(0).toLocaleUpperCase('tr'), b = c !== h ? '<h2>' + c + '</h2>' : ''; h = c; return '<div class="sz-madde" id="s-' + k + '">' + b + '<dt>' + x.ad + (x.kok ? ' <span>' + x.kok + '</span>' : '') + '</dt><dd>' + S(x.m) + (x.b ? ' <a href="#/bolum/' + x.b + '">' + x.b + '. bölüm</a>' : '') + '</dd></div>'; }).join('') || '<p class="bos">Bu sözcük sözlükte yok. Üstteki büyüteçle bütün atlasta arayabilirsin.</p>'; }
    kok.querySelector('input').addEventListener('input', function (e) { ciz(A.sade(e.target.value)); }); ciz('');
    if (par) setTimeout(function () { var e = document.getElementById('s-' + par); if (e) { e.scrollIntoView({ block: 'center' }); e.classList.add('isik'); } }, 30);
  };

  /* ---------- Kaynaklar ve yöntem ---------- */
  Y.hakkinda = function (kok) {
    kok.innerHTML = bas('Kaynaklar ve yöntem', 'Bu atlas nasıl hazırlandı, neye dayanıyor, nerede dikkatli okunmalı?') + '<article class="yazi">' + A.metin(
      '<h2>İki iskelet kaynak</h2>\n\nKonu başlıkları ve tarihsel akış iki klasik felsefe tarihinden yola çıkılarak kuruldu: Frank Thilly, *A History of Philosophy* (Ledger Wood tarafından gözden geçirilmiş 3. basım, 1957) ve William Turner, *History of Philosophy* (1903). Bölümlerin sonunda, konunun bu kitaplarda nerede bulunduğu belirtilir. Metinler bu kitaplardan çeviri ya da özet değildir; baştan yazılmıştır.\n\n' +
      '<h2>Tamamlanan boşluklar</h2>\n\nİki kitap da kendi çağının sınırlarını taşır. Thilly, felsefenin yalnızca Yunanlılarda doğduğunu söyleyerek başlar ve İslam dünyasının doğusunda felsefenin 11. yüzyılda bittiğini yazar. Bugünkü araştırma bu iki yargıyı da paylaşmıyor. Çin ve Hint düşüncesi, İslam felsefesinin İbn Sina sonrası, Osmanlı ve Türkiye, kadın düşünürler, 20. yüzyılın ikinci yarısı ve dönemlerin ekonomik arka planı genel felsefe tarihi birikimiyle tamamlandı.\n\n' +
      '<h2>Tarihler</h2>\n\nAntik ve Orta Çağ tarihlerinin çoğu yaklaşıktır. “y.” (yaklaşık) işareti bunu gösterir. Aynı olay için kaynaklar birkaç yıl farklı tarih verebilir; atlas en yaygın kabul gören tarihi kullanır.\n\n' +
      '<h2>Rivayet ve bilgi</h2>\n\nFelsefe tarihi güzel öykülerle doludur ve bir kısmı sonradan uydurulmuştur. Her bölümdeki “Rivayet mi, bilgi mi?” kutusu yaygın söylenceleri ayıklar. “Bir an” başlıklı sahneler ise bilinen tarihsel koşullara dayanan canlandırmalardır; konuşma ve kişi ayrıntıları kurgudur ve böyle işaretlenmiştir.\n\n' +
      '<h2>Sadeleştirme</h2>\n\nKarşılaştırma tabloları, eksenler ve modeller düşünceyi kavramak içindir. Hiçbir filozof bir tablo hücresine sığmaz. Bir düşünür ilgini çekerse bölüm sonundaki “Kendisinden oku” önerilerine geç.\n\n' +
      '<h2>Harita</h2>\n\nKıyı çizgileri kamu malı Natural Earth verisinden sadeleştirildi. Düşünürler haritada, en verimli dönemlerini geçirdikleri ya da en çok anıldıkları şehirde gösterilir; çoğu birden fazla yerde yaşadı.\n\n' +
      '<h2>Çevrimdışı kullanım</h2>\n\nAtlas internet istemez, dışarıya veri göndermez. Tema, yazı boyu ve okuduğun bölümler yalnızca bu tarayıcıda saklanır.') + '<p><button type="button" class="dugme" id="sifirla">Okuma kayıtlarımı sil</button> <span id="sifir-not" role="status"></span></p></article>';
    kok.querySelector('#sifirla').addEventListener('click', function () { A.sakla.koy('okunan', []); A.sakla.koy('son', 0); kok.querySelector('#sifir-not').textContent = 'Okuma kayıtların silindi.'; });
  };
})(ATLAS);
