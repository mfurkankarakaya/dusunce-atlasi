/* Kavramların evrimi: k = düşünür, m = verdiği anlam, d = neden değişti */
ATLAS.kavramlar = [
  { id: 'ozgurluk', ad: 'Özgürlük', soru: 'Efendisiz yaşamak mı, kendine hâkim olmak mı, seçmek mi?', duraklar: [
    { k: 'sokrates', m: 'Tutkularının değil aklının sözünü dinlemek.', d: 'Atina’da özgür olmak önce köle olmamak, mecliste oy vermek demekti. Sokrates bakışı içeri çevirdi.' },
    { k: 'epiktetos', m: 'Elinde olmayanı istememek. Bedenin zincirlenebilir, yargın zincirlenemez.', d: 'Kent bağımsızlığını yitirince özgürlük meydandan ruha taşındı. Bunu yazan bir köleydi.' },
    { k: 'augustinus', m: 'Kötüyü seçebilme gücümüz var; iyiyi seçmek için yardım gerekir.', d: 'İrade kavramı doğdu: Bilmek yetmiyor, istemek ayrı bir şey.' },
    { k: 'hobbes', m: 'Hareketin önünde dış engel bulunmaması.', d: 'Mekanik doğa biliminin dili siyasete geçti: insan da bir hareketli cisim.' },
    { k: 'rousseau', m: 'Kendi koyduğumuz yasaya uymak.', d: 'Hobbes’ta yasa özgürlüğü sınırlar, Rousseau’da onu kurar.' },
    { k: 'kant', m: 'Aklın kendine yasa koyması, yani özerklik.', d: 'Rousseau’nun siyasi düşüncesi tek tek her insanın ahlakına çevrildi.' },
    { k: 'mill', m: 'Başkasına zarar vermedikçe kendi yaşamını istediğin gibi denemek.', d: 'Tehlike artık yalnız kral değil, çoğunluğun baskısı.' },
    { k: 'marx', m: 'Yeteneklerini geliştirecek zamana ve araca sahip olmak.', d: 'Aç insana seçme hakkı vermek yeterli mi? Özgürlüğün maddi koşulu gündeme geldi.' },
    { k: 'sartre', m: 'İnsan özgür olmaya mahkûmdur; seçmemek de bir seçimdir.', d: 'İşgal altındaki Paris’te her gün, küçük bir seçim bile ağırdı.' }
  ], sonuc: 'Özgürlük iki bin yılda dışarıdan içeriye, içeriden yasaya, yasadan maddi koşullara yürüdü. Bugün “özgürüm” dediğinde bu anlamlardan hangisini kullanıyorsun?' },
  { id: 'adalet', ad: 'Adalet', soru: 'Herkese aynısı mı, herkese hakkı olan mı, en çok kişiye yarayan mı?', duraklar: [
    { k: 'platon', m: 'Herkesin kendi işini yapması; ruhta ve devlette uyum.', d: 'Sokrates’i oylamayla öldüren kente karşı bir uzmanlık düzeni.' },
    { k: 'aristoteles', m: 'Eşitlere eşit, farklılara farkları oranında davranmak.', d: 'Dağıtma ile düzeltmeyi ayırdı: Pay vermek başka, zararı gidermek başka.' },
    { k: 'farabi', m: 'Şehrin ortak iyilerinin, güvenlik, onur ve servetin, hak edişe göre bölüşülmesi.', d: 'Yunan kenti yerine çok halklı, çok dinli bir imparatorluk düşünülüyordu.' },
    { k: 'aquinas', m: 'Herkese hakkını verme iradesi. Haksız yasa, yasa sayılmaz.', d: 'Kralların üstünde bir doğal yasa fikri güçlendi.' },
    { k: 'kinalizade', m: 'Devleti ayakta tutan döngü: adalet halkı, halk hazineyi, hazine orduyu yaşatır.', d: 'Adalet bir erdem olduğu kadar bir mali düzen de oldu.' },
    { k: 'hume', m: 'Kıt mal ve sınırlı cömertlik karşısında geliştirilmiş yararlı bir uzlaşım.', d: 'Adalet gökten indirilip insan alışkanlığına bağlandı.' },
    { k: 'marx', m: 'Biçimsel eşitlik gerçek eşitsizliği örtebilir: herkesten yeteneğine, herkese ihtiyacına göre.', d: 'Fabrika çağında sözleşme özgürlüğü ile açlık yan yana duruyordu.' },
    { k: 'rawls', m: 'Kim olacağını bilmeden seçeceğin kurallar.', d: 'Refah devleti ve yurttaşlık hakları mücadelesi sırasında sözleşme fikri geri döndü.' }
  ], sonuc: 'Platon’da herkes yerini bilir, Rawls’ta kimse yerini bilmeden seçer. Aradaki yol, eşit insan fikrinin tarihidir.' },
  { id: 'bilgi', ad: 'Bilgi', soru: 'Bildiğimizi nereden biliyoruz?', duraklar: [
    { k: 'parmenides', m: 'Akıl gösterir, duyular yanıltır.', d: 'Görünüş ile gerçeklik ilk kez böyle keskin ayrıldı.' },
    { k: 'protagoras', m: 'Her şeyin ölçüsü insandır.', d: 'Kentten kente gezen öğretmen, törelerin nasıl değiştiğini görmüştü.' },
    { k: 'platon', m: 'Bilgi, değişmeyen ideaları hatırlamaktır; sanıdan farklıdır.', d: 'Göreceliğe karşı matematiğin kesinliği örnek alındı.' },
    { k: 'aristoteles', m: 'Tek tek şeyleri gözle, ortak olanı çıkar, nedenini göster.', d: 'Platon’un göğündeki idealar şeylerin içine indi.' },
    { k: 'ibnheysem', m: 'Gözlem ile matematik birlikte; eskinin sözü de sınanır.', d: 'Optikte otorite ile deney çatıştığında deney seçildi.' },
    { k: 'gazzali', m: 'Duyudan da akıldan da kuşkulandım; kesinlik bir ışıkla geldi.', d: 'Mezhepler yarışırken “kesin bilgi nasıl olur?” kişisel bir bunalıma dönüştü.' },
    { k: 'descartes', m: 'Kuşkudan sağ çıkan açık ve seçik düşünce.', d: 'Kopernik’ten sonra duyulara, din savaşlarından sonra otoriteye güven kalmamıştı.' },
    { k: 'locke', m: 'Zihin boş bir kâğıt; onu deneyim yazar.', d: 'Hekim ve Kraliyet Akademisi üyesi olarak gözleme güveniyordu.' },
    { k: 'kant', m: 'Deneyimle başlar, ama zihnin kalıplarıyla kurulur.', d: 'Akılcılar ile deneyciler arasındaki kavganın hakemliği.' },
    { k: 'popper', m: 'Kesin bilgi yok; henüz çürütülememiş tahminler var.', d: 'Einstein, iki yüz yıl kesin sayılan Newton’ı düzeltmişti.' }
  ], sonuc: 'Kesinlik arayışıyla başlayan yol, yanılabilirliğin kabulüne vardı. Bilimin gücü de buradan geliyor.' },
  { id: 'ruh', ad: 'Ruh ve zihin', soru: 'İçimde “ben” diyen nedir?', duraklar: [
    { k: 'anaksimenes', m: 'Bizi bir arada tutan soluk, hava.', d: 'Yunanca psykhe sözcüğü önce soluk demekti.' },
    { k: 'pisagor', m: 'Bedenden bedene göçen ölümsüz konuk.', d: 'Gizem dinlerinin etkisi: beden bir mezar.' },
    { k: 'platon', m: 'Akıl, coşku ve istekten oluşan üç parçalı yönetim.', d: 'İç çatışmayı açıklamak için ruh bölündü.' },
    { k: 'aristoteles', m: 'Canlı bedenin biçimi; bıçak için keskinlik neyse beden için ruh o.', d: 'Biyoloğun gözü: Bitkinin de ruhu, yani yaşama işlevi var.' },
    { k: 'ibnsina', m: 'Boşlukta asılı, hiçbir şey duymayan insan bile var olduğunu bilir.', d: 'Benliğin bedenden bağımsız bilincini gösteren düşünce deneyi.' },
    { k: 'descartes', m: 'Düşünen, yer kaplamayan töz.', d: 'Beden bir makine sayılınca zihin için ayrı bir yer gerekti.' },
    { k: 'hume', m: 'Hızla geçen algılar demeti; ortada bir sahip yok.', d: 'Deneycilik içe çevrildi ve “ben” bulunamadı.' },
    { k: 'james', m: 'Kesintisiz akan bir bilinç ırmağı.', d: 'Laboratuvar psikolojisi doğarken yaşanan bilinç savunuldu.' },
    { k: 'merleauponty', m: 'Zihin, dünyada iş gören bedendir.', d: 'Beyin yaralanması geçiren askerler üzerine yapılan araştırmalar yol gösterdi.' },
    { k: 'turing', m: 'Uygun biçimde konuşan bir makineye de zihin demeyecek misin?', d: 'Hesaplayan makineler soruyu laboratuvardan masamıza taşıdı.' }
  ], sonuc: 'Soluktan yazılıma: Ruhun tarihi, her çağın elindeki en etkileyici şeye bakarak kendini anlatma tarihidir.' },
  { id: 'varlik', ad: 'Varlık ve madde', soru: 'Her şeyin altında ne var?', duraklar: [
    { k: 'thales', m: 'Su.', d: 'Liman kentinde yaşam suya bağlıydı. Asıl yenilik, çokluğun altında birlik aramaktı.' },
    { k: 'herakleitos', m: 'Sürekli değişen, ölçülü yanan ateş.' , d: 'Töz yerine süreç öne çıktı.' },
    { k: 'demokritos', m: 'Atomlar ve boşluk.', d: 'Parmenides’in değişmez varlığı parçalanıp boşluğa saçıldı.' },
    { k: 'platon', m: 'Asıl var olan idealardır; gördüklerimiz onlardan pay alır.', d: 'Herakleitos’un akan dünyası ile Parmenides’in değişmezi iki ayrı kata yerleşti.' },
    { k: 'aristoteles', m: 'Madde ile biçimin birliği olan tek tek şeyler.', d: 'Heykelin tuncu ile şekli ayrı ayrı var olmaz.' },
    { k: 'ibnsina', m: 'Bir şeyin ne olduğu başka, var olması başka. Yalnız Tanrı’da ikisi birdir.', d: 'Yaratılış düşüncesi yeni bir ayrım istedi.' },
    { k: 'spinoza', m: 'Tek bir töz var: Tanrı ya da Doğa.' , d: 'Descartes’ın iki tözü bire indirildi.' },
    { k: 'berkeley', m: 'Var olmak algılanmaktır; “madde” gereksiz bir varsayım.', d: 'Locke, maddenin kendisini bilemeyeceğimizi söylemişti. Berkeley bilemediğimiz şeyi attı.' },
    { k: 'schopenhauer', m: 'Kör, amaçsız bir isteme.' , d: 'Kant’ın bilinemez dediği şeyi kendi içinde yakaladığını düşündü.' },
    { k: 'heidegger', m: 'Soruyu unuttuk: “Var” derken ne demek istiyoruz?', d: 'Soru tek tek var olanlardan varlığın anlamına kaydı.' }
  ], sonuc: 'Fizikçiler de bu soruyu sürdürüyor. Alanlar ve parçacıklar, Thales’in başlattığı aramanın bugünkü adları.' },
  { id: 'tanri', ad: 'Tanrı', soru: 'Felsefe Tanrı’dan söz ederken hangi soruyu soruyor?', duraklar: [
    { k: 'ksenophanes', m: 'İnsana benzemeyen tek tanrı.', d: 'Homeros’un kavga eden tanrıları alaya alındı.' },
    { k: 'aristoteles', m: 'Kendisi hareket etmeden her şeyi çeken, kendini düşünen düşünce.', d: 'Hareketin açıklaması için bir ilk ilke.' },
    { k: 'plotinos', m: 'Hakkında konuşulamayan, her şeyin ondan taştığı Bir.', d: 'Her çokluk bir birliğe dayanıyorsa, en baştaki ilke hiçbir çokluk taşımamalıydı.' },
    { k: 'ibnsina', m: 'Zorunlu varlık: var olmaması düşünülemeyen.', d: 'Kanıt evrenin düzenine değil varlık kavramına dayandırıldı.' },
    { k: 'ibnmeymun', m: 'Ancak ne olmadığını söyleyebiliriz.', d: 'İnsan sözcüklerinin Tanrı’ya uygulanma sınırı.' },
    { k: 'aquinas', m: 'Beş yoldan akılla varılabilen, özü ancak vahiyle açılan ilk neden.', d: 'Arapça üzerinden dönen Aristoteles, inancı gözlenen dünyadan başlayarak temellendirme isteği uyandırdı.' },
    { k: 'pascal', m: 'Filozofların değil, yüreğin Tanrı’sı.' , d: 'Mekanik evren soğuktu; akıl bu soruda yeterli bulunmadı.' },
    { k: 'spinoza', m: 'Doğanın kendisi, mucizesi olmayan zorunluluk.', d: 'Sonsuz bir tözün dışında başka bir şeye yer kalmaz; yaratan ile yaratılan ayrımı kalktı.' },
    { k: 'kant', m: 'Kanıtlanamaz da çürütülemez de; ahlakın istediği bir umut.', d: 'Bilgi deneyimle sınırlanınca Tanrı sorusu bilginin alanından ahlakın alanına geçti.' },
    { k: 'feuerbach', m: 'İnsanın göğe yansıttığı kendi özü.', d: 'Soru ters çevrildi: Tanrı insanı nasıl yarattı değil, insan Tanrı düşüncesine neden gerek duydu?' },
    { k: 'nietzsche', m: 'Tanrı öldü, onu biz öldürdük; şimdi değerleri kim taşıyacak?', d: 'Bir inanç açıklaması değil, bir kültür teşhisi.' }
  ], sonuc: 'Bu sıra bir “ilerleme” çizgisi değildir. Bugün yeryüzünde bu yanıtların hepsini savunan ciddi düşünürler var.' },
  { id: 'iyi-yasam', ad: 'İyi yaşam', soru: 'Nasıl yaşamalı?', duraklar: [
    { k: 'konfucyus', m: 'İlişkilerin hakkını vererek, her gün biraz daha insan olarak.', d: 'Düzeni dağılmış bir ülkede onarım, sofradaki davranıştan başlıyordu.' },
    { k: 'buda', m: 'Tutunmayı bırakarak; ne zevke dalma ne kendine eziyet.', d: 'Sarayda bolluğu, ormanda açlığı denemiş, ikisinde de aradığını bulamamıştı.' },
    { k: 'aristoteles', m: 'Yeteneklerini erdemle, dostlarla ve tam bir ömür boyunca kullanarak.' , d: 'Mutluluk bir duygu değil bir etkinlik.' },
    { k: 'epikuros', m: 'Acıdan ve korkudan uzak, az şeyle, dostlar arasında.', d: 'Siyasetin tehlikeli olduğu çağda bir bahçe.' },
    { k: 'seneca', m: 'Zamanı kendine ait kılarak; talih ne verirse versin iç düzeni koruyarak.', d: 'Sarayda servet de yaşam da bir günde yitirilebiliyordu; güvenli tek yer içerisiydi.' },
    { k: 'augustinus', m: 'Sevgiyi doğru sıraya koyarak; yürek Tanrı’da dinlenene dek huzursuzdur.', d: 'Mutluluk insanın kendi başarısı olmaktan çıkıp bir özleme dönüştü.' },
    { k: 'kant', m: 'Mutlu olmaya layık olarak.', d: 'Ahlak mutluluğun aracı olmaktan çıkarıldı.' },
    { k: 'bentham', m: 'Hazzı artırıp acıyı azaltarak, herkesi eşit sayarak.', d: 'Soru tek kişiden topluma geçti: Hangi yasa kaç kişinin acısını azaltır?' },
    { k: 'nietzsche', m: 'Yaşamını sonsuz kez yinelensin isteyecek kadar severek.', d: 'Öte dünyaya bağlanan umut çekilince, bu yaşamın kendisi ölçü oldu.' },
    { k: 'camus', m: 'Anlam garantisi olmadan, başkaldırarak ve gözün açık.', d: 'İki dünya savaşından sonra hazır bir anlama güvenmek güçleşmişti.' }
  ], sonuc: 'Antik çağ “nasıl yaşamalı?” diye sordu, modern çağ çoğu kez “ne yapmalı?” diye. Son elli yılda ilk soru geri döndü.' },
  { id: 'devlet', ad: 'Devlet ve iktidar', soru: 'Birinin ötekine söz geçirmesi nasıl haklı olur?', duraklar: [
    { k: 'platon', m: 'Gemiyi kaptan yönetir: Devleti bilenler yönetmeli.', d: 'Oylamayla verilmiş bir ölüm kararı, çoğunluğa güveni sarsmıştı.' },
    { k: 'aristoteles', m: 'İnsan siyasal bir canlıdır; orta sınıfı geniş olan düzen dayanıklıdır.', d: 'Yüz elli sekiz anayasa incelendi.' },
    { k: 'mengzi', m: 'Halkın geçimini sağlayamayan, yönetme hakkını yitirir.', d: 'Savaşan beylikler halkı ezerken, tahtın hakkı halkın durumuna bağlandı.' },
    { k: 'farabi', m: 'Mutluluk için yardımlaşan şehir; başında hem bilge hem yol gösterici biri.', d: 'Platon’un filozof yöneticisi, vahye inanan bir toplumun diline çevrildi.' },
    { k: 'ibnhaldun', m: 'Dayanışma bağıyla kurulur, rahatlıkla çürür.', d: 'Olması gereken değil, olan incelendi.' },
    { k: 'machiavelli', m: 'Korunması gereken bir güç dengesi; iyi niyet yetmez.', d: 'Yabancı ordular İtalya’yı çiğnerken, olması gereken değil olan anlatıldı.' },
    { k: 'hobbes', m: 'Korkudan doğan sözleşme, bölünmez egemen.', d: 'Bir kralın idam edildiği iç savaşta, yetkinin gökten geldiği düşüncesi çöktü.' },
    { k: 'locke', m: 'Hakları koruma emaneti; ihanet ederse geri alınır.', d: 'Korku, bölünmez bir egemene razı olmaya yetmedi; egemenin kendisi de tehlike olabilirdi.' },
    { k: 'marx', m: 'Egemen sınıfın ortak işlerini yürüten kurul.', d: 'Yasa önünde eşit olanlar fabrikanın kapısında eşit değildi.' },
    { k: 'arendt', m: 'İktidar, birlikte eyleyen insanlar arasında doğar; şiddet onun karşıtıdır.', d: 'Totaliter devletler, korkuyla susturmanın birlikte karar vermek olmadığını gösterdi.' },
    { k: 'foucault', m: 'İktidar bir merkezde oturmaz; okulda, klinikte, kışlada dolaşır.', d: 'Kral gitmiş, denetim artmıştı. Bakış saraydan gündelik kurumlara çevrildi.' }
  ], sonuc: '“Kim yönetmeli?” sorusu zamanla “gücü nasıl sınırlarız?”a, sonra “güç bizi nasıl biçimlendiriyor?”a dönüştü.' },
  { id: 'doga', ad: 'Doğa', soru: 'Doğa bir anne mi, bir makine mi, bir ağ mı?', duraklar: [
    { k: 'anaksimandros', m: 'Karşıtların birbirine borç ödediği, kendi adaleti olan düzen.', d: 'Kentte yasa ve mahkeme vardı; aynı dil doğaya da uygulandı.' },
    { k: 'aristoteles', m: 'Her şeyin kendi amacına doğru geliştiği canlı bir bütün.', d: 'Civcivi yumurtada, balığı ağda izleyen biri, gelişen şeylerde bir yön gördü.' },
    { k: 'ibnheysem', m: 'Matematikle okunan, deneyle sorgulanan alan.', d: 'Görmeyi açıklayan iki eski kuram çelişince, hakem olarak düzenekli gözlem seçildi.' },
    { k: 'galileo', m: 'Matematik diliyle yazılmış bir kitap.', d: 'Amaçlar atıldı, ölçülebilir olan kaldı.' },
    { k: 'descartes', m: 'Dev bir makine; hayvanlar da otomatlar gibi işler.', d: 'Saatler ve su düzenekleri, kendiliğinden işleyen bir dünya fikrini akla yatkın kıldı.' },
    { k: 'kant', m: 'Zihnin yasalarıyla düzenlenmiş görünüşler bütünü.', d: 'Hume’un kuşkusundan sonra, doğadaki zorunluluğun kaynağı bizde arandı.' },
    { k: 'schelling', m: 'Uyuyan tin; içinden kendini kuran bir canlılık.', d: 'Romantikler fabrikaya ve soğuk mekaniğe tepki veriyordu.' },
    { k: 'darwin', m: 'Tasarımcısız, amaçsız, ama uyum üreten uzun bir tarih.', d: 'Adalar arasında değişen türler ve milyonlarca yıllık kayalar, sabit bir düzen düşüncesini bozdu.' },
    { k: 'naess', m: 'Bize yarasın yaramasın değeri olan, parçası olduğumuz bir ağ.', d: 'Zehirlenen ırmaklar, doğayı yalnızca hammadde saymanın bedelini gösterdi.' }
  ], sonuc: 'Doğayı makine saymak bize hem aşıyı hem iklim krizini verdi. Bugünün sorusu, bu kazancı yitirmeden bakışı değiştirip değiştiremeyeceğimiz.' }
];
