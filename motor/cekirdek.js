/* Düşünce Atlası — çekirdek: ortak ad alanı, metin işleyici, küçük yardımcılar */
var ATLAS = {
  bolumler: [], dusunurler: {}, sozluk: {}, gorsel: {},
  kisimlar: [
    { no: 1, ad: 'Antik dünya', yil: 'MÖ 800 – MS 529', oz: 'Demir, para, alfabe ve kent. İnsan ilk kez kendi düşüncesi üzerine düşünüyor.' },
    { no: 2, ad: 'Orta Çağ', yil: '750 – 1400', oz: 'Bağdat’tan Kurtuba’ya, Paris’ten Tunus’a: vahiy ile akıl aynı masaya oturuyor.' },
    { no: 3, ad: 'Erken modern çağ', yil: '1400 – 1804', oz: 'Matbaa, okyanus yolları, din savaşları ve teleskop. Kesinlik yeniden aranıyor.' },
    { no: 4, ad: 'On dokuzuncu yüzyıl', yil: '1789 – 1950', oz: 'Devrim, fabrika ve imparatorluk. Tarih, düşüncenin başrolüne geçiyor.' },
    { no: 5, ad: 'Yirminci yüzyıldan bugüne', yil: '1879 – bugün', oz: 'İki dünya savaşı, laboratuvar ve ekran. Felsefe kendi araçlarını sorguluyor.' }
  ],
  bolum: function (b) { this.bolumler.push(b); }
};

(function (A) {
  'use strict';

  A.kacis = function (s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };

  /* Yılı Türkçe yazar: -399 → "MÖ 399" */
  A.yilYaz = function (y) { return y < 0 ? 'MÖ ' + (-y) : String(y); };
  A.omur = function (k) {
    var y = k.yakl ? 'y. ' : '';
    if (k.o == null) return 'd. ' + A.yilYaz(k.d);
    if (k.d < 0 && k.o < 0) return y + 'MÖ ' + (-k.d) + '–' + (-k.o);
    if (k.d < 0) return y + 'MÖ ' + (-k.d) + ' – MS ' + k.o;
    return y + k.d + '–' + k.o;
  };

  /* Metin içi işaretler
     [[terim|görünen]]  sözlük balonu      {{kisi|görünen}}  düşünür balonu
     ((5|görünen))      bölüm bağlantısı   **kalın**  *italik*  */
  A.satir = function (s) {
    return String(s)
      .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (_, k, g) {
        return '<span role="button" tabindex="0" class="terim" data-terim="' + k + '">' + (g || k) + '</span>';
      })
      .replace(/\{\{([^}|]+)(?:\|([^}]+))?\}\}/g, function (_, k, g) {
        var p = A.dusunurler[k];
        return '<span role="button" tabindex="0" class="kisi" data-kisi="' + k + '">' + (g || (p ? p.ad : k)) + '</span>';
      })
      .replace(/\(\((\d+)\|([^)]+)\)\)/g, '<a class="bolum-bag" href="#/bolum/$1">$2</a>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  };
  A.metin = function (s) {
    return String(s).trim().split(/\n\s*\n/).map(function (p) {
      p = p.trim();
      if (/^- /.test(p)) return '<ul>' + p.split(/\n\s*- |^- /).filter(Boolean).map(function (x) { return '<li>' + A.satir(x) + '</li>'; }).join('') + '</ul>';
      if (/^<(div|ul|ol|p|figure|table)/.test(p)) return A.satir(p);
      return '<p>' + A.satir(p) + '</p>';
    }).join('');
  };
  /* İşaretleri atıp düz metin verir (arama dizini için) */
  A.duz = function (s) {
    return String(s).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (_, k, g) { return g || k; })
      .replace(/\{\{([^}|]+)(?:\|([^}]+))?\}\}/g, function (_, k, g) { return g || (A.dusunurler[k] || {}).ad || k; })
      .replace(/\(\((\d+)\|([^)]+)\)\)/g, '$2').replace(/<[^>]+>/g, ' ').replace(/\*/g, '').replace(/\s+/g, ' ');
  };
  /* Türkçe karakterleri sadeleştirir: "Işık" ile "isik" eşleşir */
  A.sade = function (s) {
    return String(s).toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g')
      .replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[âàáä]/g, 'a').replace(/[îíï]/g, 'i').replace(/[ûú]/g, 'u').replace(/[éèê]/g, 'e').replace(/[’']/g, '');
  };

  A.el = function (html) {
    var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild;
  };
  A.sakla = {
    al: function (k, v) { try { var x = localStorage.getItem('atlas-' + k); return x == null ? v : JSON.parse(x); } catch (e) { return v; } },
    koy: function (k, v) { try { localStorage.setItem('atlas-' + k, typeof v === 'string' ? v : JSON.stringify(v)); } catch (e) {} }
  };
  A.bolumNo = function (no) { return A.bolumler.filter(function (b) { return b.no === +no; })[0]; };
  A.azHareket = function () { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; };

  /* Sayfa değişince durdurulacak işler (canlandırma, ses, gözlemci) */
  A.temizlik = [];
  A.temizle = function () { A.temizlik.splice(0).forEach(function (f) { try { f(); } catch (e) {} }); };
})(ATLAS);
