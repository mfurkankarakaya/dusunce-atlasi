# Düşünce Atlası

Zamansız, çevrimdışı ve etkileşimli felsefe tarihi başvuru kaynağı.
`index.html` dosyasına çift tıkla; internet, kurulum ya da sunucu gerekmez.

## Klasörler

- `index.html`: sayfa iskeleti ve dosyaların yüklenme sırası
- `style.css`: tasarım sistemi (renk, yazı, açık ve koyu tema, mobil, yazdırma)
- `app.js`: sayfalar arası geçiş, bölüm sayfası, arama, tema, yazı boyu
- `motor/cekirdek.js`: ortak ad alanı ve metin işaretleri
- `motor/harita.js`: çevrimdışı harita
- `motor/gorseller.js`: veriyle çalışan genel görseller (akış, tablo, döngü, karar ağacı...)
- `motor/deneyler.js`: konuya özel deneyler (monokord, mağara, gökyüzü, bilgisizlik peçesi...)
- `motor/araclar.js`: harita, çizelge, etki ağı, kavramlar, karşılaştırma, dizin, sözlük sayfaları
- `veri/`: düşünürler, dönemler, sözlük, kavramlar, karşılaştırma, harita verisi
- `veri/bolumler/`: her bölüm ayrı dosyada (01–24)

## İçerik düzenleme

Bölüm metinlerinde şu işaretler kullanılır:

| İşaret | Sonuç |
|---|---|
| `[[logos]]` ya da `[[logos\|logosu]]` | Sözlük balonu (`veri/sozluk.js`) |
| `{{platon}}` ya da `{{platon\|Platon’un}}` | Düşünür balonu (`veri/dusunurler.js`) |
| `((4\|Platon bölümü))` | Bölüm bağlantısı |
| `**kalın**`, `*italik*` | Vurgu |

Yeni bölüm eklemek için `veri/bolumler/` içine dosyayı koy ve `index.html` sonundaki listeye bir satır ekle.
Metin içinde düz kesme işareti (') yerine kıvrık olanı (’) kullan; düz işaret dosyayı bozabilir.

Kıyı çizgileri: Natural Earth (kamu malı).

Mahmut Furkan KARAKAYA tarafından eğitim amaçlı oluşturulmuştur.
