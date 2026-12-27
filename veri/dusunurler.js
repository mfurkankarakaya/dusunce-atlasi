/* Düşünürler. Sıra: kimlik, ad, doğum, ölüm, yaklaşık mı, şehir, enlem, boylam, bölüm, okul, öz, beslendikleri, karşı çıktıkları */
(function (D) {
  var K = function (id, ad, d, o, yakl, yer, lat, lon, b, okul, oz, etk, kars) {
    D[id] = { ad: ad, d: d, o: o, yakl: !!yakl, yer: yer, lat: lat, lon: lon, b: b, okul: okul, oz: oz, etk: etk || [], kars: kars || [] };
  };
  /* 1 */
  K('konfucyus','Konfüçyüs',-551,-479,0,'Qufu',35.6,117.0,1,'Ru okulu (Konfüçyüsçülük)','Dağılan bir düzeni ahlakla onarmak istedi: yönetici önce kendini yönetmeli, insan insana özenle davranmalı.');
  K('laozi','Laozi',-550,-470,1,'Luoyang',34.62,112.45,1,'Daoculuk','Daoculuğun efsanevi kurucusu. Zorlamadan, doğanın akışına uyarak yaşamayı ve yönetmeyi öğütleyen metin ona atfedilir.',[],['konfucyus']);
  K('buda','Buda (Siddhartha Gautama)',-480,-400,1,'Sarnath',25.38,83.02,1,'Budacılık','Acının kaynağını açgözlü tutunmada gördü; kalıcı bir benlik olmadığını, özgürleşmenin herkese açık olduğunu öğretti.');
  K('mozi','Mozi',-470,-391,1,'Shangqiu',34.41,115.65,1,'Mohizm','Zanaatkâr kökenli düşünür. Ayrımsız sevgiyi savundu, saldırı savaşına karşı çıktı, eylemi halka yararıyla ölçtü.',[],['konfucyus']);
  K('zhuangzi','Zhuangzi',-369,-286,1,'Shangqiu',34.41,115.65,1,'Daoculuk','Mizah ve öyküyle düşündü: Her bakış bir yerden bakar, kesin ayrımlar çoğu kez dilin oyunudur.',['laozi'],['konfucyus','mozi']);
  K('mengzi','Mengzi (Mencius)',-372,-289,1,'Zoucheng',35.4,117.0,1,'Konfüçyüsçülük','İnsan doğasında iyiliğin filizleri bulunduğunu, halkı ezen yöneticinin yönetme hakkını yitirdiğini savundu.',['konfucyus'],['mozi']);
  K('hanfeizi','Han Feizi',-280,-233,1,'Xinzheng',34.4,113.73,1,'Yasacılık (Legalizm)','Düzeni erdeme değil açık yasaya, ödüle ve cezaya dayandırdı; Çin’i birleştiren Qin devletinin aklı oldu.',[],['konfucyus']);
  K('nagarjuna','Nagarjuna',150,250,1,'Amaravati',16.57,80.36,1,'Madhyamaka Budacılığı','Hiçbir şeyin kendi başına var olmadığını, her şeyin koşullara bağlı olduğunu (boşluk) sıkı akıl yürütmeyle gösterdi.',['buda']);
  /* 2 */
  K('thales','Thales',-624,-546,1,'Milet',37.53,27.28,2,'Milet okulu','Her şeyin kaynağının su olduğunu söyledi. Asıl yenilik yanıtta değil soruda: Dünyayı tanrı öyküsüyle değil doğayla açıklamak.');
  K('anaksimandros','Anaksimandros',-610,-546,1,'Milet',37.53,27.28,2,'Milet okulu','Kaynağı belirsiz ve sınırsız olanda (apeiron) aradı; ilk Yunan dünya haritasını çizdiği aktarılır.',['thales']);
  K('anaksimenes','Anaksimenes',-586,-526,1,'Milet',37.53,27.28,2,'Milet okulu','Her şeyi havanın sıkışıp seyrelmesiyle açıkladı: niteliği niceliğe bağlayan ilk denemelerden biri.',['anaksimandros']);
  K('pisagor','Pisagor',-570,-495,1,'Kroton',39.08,17.12,2,'Pisagorculuk','Evrenin düzenini sayıda buldu, ruh göçüne inandı; bilim ile tarikatı birleştiren bir topluluk kurdu.');
  K('ksenophanes','Ksenophanes',-570,-478,1,'Kolophon',38.11,27.14,2,'İyonya düşüncesi','İnsanların tanrıları kendilerine benzettiğini söyleyen gezgin ozan; atların tanrısı at olurdu diyordu.');
  K('herakleitos','Herakleitos',-535,-475,1,'Efes',37.94,27.34,2,'İyonya düşüncesi','Her şey değişir, ama değişimin bir ölçüsü vardır: logos. Karşıtların gerilimi dünyayı ayakta tutar.',[],['pisagor','ksenophanes']);
  K('parmenides','Parmenides',-515,-450,1,'Elea',40.16,15.15,2,'Elea okulu','Yalnızca akla güvenip çarpıcı bir sonuca vardı: Var olan birdir, değişmez; değişim bir görünüştür.',['ksenophanes'],['herakleitos']);
  K('zenonelea','Elealı Zenon',-490,-430,1,'Elea',40.16,15.15,2,'Elea okulu','Hocası Parmenides’i savunmak için hareketin çelişkili olduğunu gösteren paradokslar kurdu.',['parmenides']);
  K('empedokles','Empedokles',-494,-434,1,'Akragas',37.31,13.58,2,'Çoğulcular','Dört kök (toprak, su, hava, ateş) ve iki kuvvet (sevgi, çekişme) ile hem kalıcılığı hem değişimi açıkladı.',['parmenides','pisagor']);
  K('anaksagoras','Anaksagoras',-500,-428,1,'Atina',37.98,23.73,2,'Çoğulcular','Felsefeyi İyonya’dan Atina’ya taşıdı. Güneş’in kızgın bir kütle olduğunu söylediği için dinsizlikle suçlandı.',['anaksimenes']);
  K('demokritos','Demokritos',-460,-370,1,'Abdera',40.93,24.97,2,'Atomculuk','Gerçekte yalnızca atomlar ve boşluk var dedi; tat, renk, sıcaklık uzlaşımdan ibaretti.',['parmenides','zenonelea']);
  /* 3 */
  K('protagoras','Protagoras',-490,-420,1,'Atina',37.98,23.73,3,'Sofistler','“İnsan her şeyin ölçüsüdür” diyerek bilginin bakış açısına bağlı olduğunu savundu; ücretle yurttaşlık becerisi öğretti.',['herakleitos']);
  K('gorgias','Gorgias',-483,-375,1,'Atina',37.98,23.73,3,'Sofistler','Sözün gücünü ilacınkine benzeten büyük hatip. Dilin gerçeği taşıyıp taşıyamayacağını sorguladı.',['zenonelea'],['parmenides']);
  K('sokrates','Sokrates',-470,-399,1,'Atina',37.98,23.73,3,'Atina felsefesi','Tek satır yazmadı. Sorularıyla insanlara bildiklerini sandıkları şeyi bilmediklerini gösterdi; bedelini hayatıyla ödedi.',['anaksagoras'],['protagoras','gorgias']);
  /* 4-5 */
  K('platon','Platon',-428,-348,1,'Atina',37.98,23.73,4,'Akademia','Değişen dünyanın ardında değişmeyen idealar aradı. Hocasını öldüren kente bakıp adil bir devletin nasıl kurulacağını sordu.',['sokrates','pisagor','parmenides','herakleitos'],['protagoras','demokritos']);
  K('aristoteles','Aristoteles',-384,-322,0,'Atina',37.98,23.73,5,'Lykeion (Peripatos)','Gerçeği tek tek şeylerin içinde aradı. Mantığı kurdu, canlıları sınıfladı, iyi yaşamı erdemli etkinlik olarak tanımladı.',['platon','empedokles'],['platon','demokritos']);
  /* 6 */
  K('diyojen','Sinoplu Diyojen',-404,-323,1,'Atina',37.98,23.73,6,'Kinikler','Mülkü, ünü ve görgüyü reddedip bir küpte yaşadı; bedeniyle ve şakalarıyla felsefe yaptı.',['sokrates'],['platon']);
  K('pyrrhon','Pyrrhon',-360,-270,1,'Elis',37.89,21.37,6,'Şüphecilik','İskender’in ordusuyla Hindistan’a gitti. Yargıyı askıya almanın iç huzuru getirdiğini yaşayarak gösterdi.',['demokritos']);
  K('epikuros','Epikuros',-341,-270,0,'Atina',37.98,23.73,6,'Epikurosçuluk','En yüksek iyi hazdır, ama haz sofrada değil korkusuzlukta ve dostlukta bulunur. Bahçesine kadınları ve köleleri de aldı.',['demokritos'],['platon']);
  K('zenonkition','Kıbrıslı Zenon',-334,-262,1,'Atina',37.98,23.73,6,'Stoacılık','Bir deniz kazasından sonra felsefeye sarıldı; doğaya ve akla uygun yaşamayı öğreten Stoa’yı kurdu.',['diyojen','herakleitos','sokrates'],['epikuros']);
  K('khrysippos','Khrysippos',-279,-206,1,'Atina',37.98,23.73,6,'Stoacılık','Stoacılığın sistem kurucusu; önermeler mantığının ilk büyük ustası.',['zenonkition']);
  K('cicero','Cicero',-106,-43,0,'Roma',41.9,12.5,6,'Seçmecilik','Yunan felsefesini Latinceye taşıdı, kavramlarının çoğuna bugün kullandığımız adları verdi.',['platon','zenonkition','aristoteles'],['epikuros']);
  K('lucretius','Lucretius',-99,-55,1,'Roma',41.9,12.5,6,'Epikurosçuluk','Atomculuğu görkemli bir Latince şiire dönüştürdü: korkunun panzehri doğayı bilmektir.',['epikuros','demokritos']);
  K('seneca','Seneca',-4,65,1,'Roma',41.9,12.5,6,'Stoacılık','Neron’un danışmanı ve çok zengin bir Stoacı. Zaman, öfke ve ölüm üzerine mektupları hâlâ okunuyor.',['zenonkition','khrysippos']);
  K('epiktetos','Epiktetos',50,135,1,'Nikopolis',39.01,20.73,6,'Stoacılık','Pamukkale yakınlarında köle doğdu, felsefe hocası oldu: Elinde olanla olmayanı ayır.',['zenonkition','sokrates'],['epikuros']);
  K('marcus','Marcus Aurelius',121,180,0,'Roma',41.9,12.5,6,'Stoacılık','Salgın ve sınır savaşları arasında kendine notlar yazan Roma imparatoru.',['epiktetos']);
  K('sekstos','Sekstos Empeirikos',160,210,1,'İskenderiye',31.2,29.92,6,'Şüphecilik','Hekim ve şüpheci. Antik kuşkuculuğun bütün cephaneliğini kayda geçirdi.',['pyrrhon'],['khrysippos']);
  /* 7 */
  K('philon','İskenderiyeli Philon',-20,50,1,'İskenderiye',31.2,29.92,7,'Yahudi-Helen felsefesi','Tevrat’ı Yunan felsefesiyle, alegoriyle yorumladı; logos’u Tanrı ile dünya arasına yerleştirdi.',['platon','zenonkition']);
  K('origenes','Origenes',185,253,1,'İskenderiye',31.2,29.92,7,'Hristiyan Platonculuğu','Kutsal metni felsefeyle okuyan ilk büyük Hristiyan bilgin; pagan Kelsos’un eleştirilerini tek tek yanıtladı.',['platon','philon']);
  K('plotinos','Plotinos',204,270,1,'Roma',41.9,12.5,7,'Yeni Platonculuk','Her şeyin Bir’den ışığın güneşten yayılması gibi taştığını, ruhun oraya dönebileceğini öğretti.',['platon','aristoteles'],['zenonkition']);
  K('hypatia','Hypatia',360,415,1,'İskenderiye',31.2,29.92,7,'Yeni Platonculuk','Matematikçi ve filozof. İskenderiye’de her inançtan öğrenci yetiştirdi, kentin siyasi çatışmasında öldürüldü.',['plotinos']);
  K('augustinus','Augustinus',354,430,0,'Hippo',36.88,7.75,7,'Hristiyan felsefesi','İçe dönerek düşündü: zaman, bellek, irade ve kötülük. Roma yıkılırken tarihe yeni bir anlam verdi.',['platon','plotinos','cicero']);
  K('proklos','Proklos',412,485,0,'Atina',37.98,23.73,7,'Yeni Platonculuk','Atina’daki okulun son büyük sistemcisi. Yapıtları adı gizlenerek hem İslam hem Hristiyan dünyasına sızdı.',['plotinos']);
  K('boethius','Boethius',480,524,1,'Pavia',45.19,9.15,7,'Geç Antik felsefe','Ölümü beklerken Felsefenin Tesellisi’ni yazdı; Aristoteles mantığını Latin Orta Çağı’na bıraktı.',['aristoteles','platon','augustinus']);
  /* 8 */
  K('kindi','Kindi',801,873,1,'Bağdat',33.31,44.36,8,'Meşşai felsefe','İlk İslam filozofu. “Gerçeği nereden gelirse gelsin almaktan utanmayalım” ilkesini savundu.',['aristoteles','plotinos','proklos']);
  K('razi','Ebu Bekir er-Razi',865,925,1,'Rey',35.59,51.44,8,'Bağımsız düşünür','Büyük hekim. Aklın herkese yettiğini savundu ve otoriteye, Galenos’a bile, itiraz etti.',['platon','demokritos'],['aristoteles']);
  K('farabi','Farabi',870,950,1,'Bağdat',33.31,44.36,8,'Meşşai felsefe','“İkinci öğretmen.” Mantığı yerleştirdi, erdemli şehir kuramını kurdu, müzik üzerine dev bir kitap yazdı.',['aristoteles','platon','plotinos','kindi']);
  K('ibnheysem','İbnü’l-Heysem',965,1040,1,'Kahire',30.04,31.24,8,'Doğa felsefesi','Görmeyi gözden çıkan değil göze giren ışıkla açıkladı ve iddiaları deneyle sınadı.',['aristoteles']);
  K('biruni','Biruni',973,1048,1,'Gazne',33.55,68.42,8,'Bağımsız düşünür','Hint düşüncesini kendi dilinden öğrenip tarafsızca anlatan bilgin; İbn Sina ile fizik üzerine yazıştı.',[],['aristoteles']);
  K('ibnsina','İbn Sina',980,1037,0,'İsfahan',32.65,51.67,8,'Meşşai felsefe','Varlık ile özü ayırdı, Tanrı’yı zorunlu varlık olarak temellendirdi; tıp kitabı yüzyıllarca okutuldu.',['aristoteles','farabi','plotinos'],['razi']);
  /* 9 */
  K('gazzali','Gazzali',1058,1111,0,'Bağdat',33.31,44.36,9,'Kelam ve tasavvuf','Filozofları kendi silahlarıyla, mantıkla eleştirdi. Kesinlik krizini anlattığı özyaşamöyküsü bir klasiktir.',['aristoteles'],['ibnsina','farabi']);
  K('ibnbacce','İbn Bacce',1085,1138,1,'Zaragoza',41.65,-0.88,9,'Endülüs Meşşailiği','Bozuk bir toplumda filozofun yalnız yaşamak zorunda kalışını yazdı; müzikçiydi de.',['farabi','aristoteles']);
  K('ibntufeyl','İbn Tufeyl',1105,1185,1,'Marakeş',31.63,-7.99,9,'Endülüs felsefesi','Issız adada tek başına büyüyüp hakikate akılla ulaşan Hay’ın romanını yazdı.',['ibnsina','gazzali','ibnbacce']);
  K('ibnrusd','İbn Rüşd',1126,1198,0,'Kurtuba',37.88,-4.78,9,'Endülüs Meşşailiği','Aristoteles’in büyük yorumcusu. “Hakikat hakikate ters düşmez” diyerek felsefeyi savundu.',['aristoteles','ibnbacce'],['gazzali','ibnsina']);
  K('ibnmeymun','Musa bin Meymun',1138,1204,0,'Kahire',30.04,31.24,9,'Yahudi Aristotelesçiliği','Hekim ve Yahudi hukukçu. Tanrı hakkında ancak ne olmadığını söyleyebileceğimizi savundu.',['aristoteles','farabi','ibnsina']);
  K('fahreddinrazi','Fahreddin er-Razi',1149,1210,0,'Herat',34.35,62.2,9,'Felsefi kelam','Kelam ile felsefeyi iç içe geçirdi; İbn Sina’yı satır satır tartışarak sonraki yüzyılların gündemini belirledi.',['gazzali','ibnsina'],['ibnsina']);
  K('suhreverdi','Sühreverdi',1154,1191,0,'Halep',36.2,37.16,9,'İşrakilik','Varlığı ışığın dereceleri olarak anlattı. Genç yaşta Halep’te idam edildi.',['platon','ibnsina'],['ibnsina']);
  K('ibnarabi','İbn Arabi',1165,1240,0,'Şam',33.51,36.29,9,'Tasavvuf metafiziği','Endülüs’ten Anadolu’ya ve Şam’a yürüdü. Varlığın birliği düşüncesi Osmanlı aydınını derinden etkiledi.',['plotinos','gazzali']);
  K('tusi','Nasîrüddin Tusi',1201,1274,0,'Meraga',37.39,46.24,9,'Meşşai felsefe','Moğol çağında Meraga gözlemevini kurdurdu, İbn Sina’yı Razi’nin eleştirilerine karşı savundu.',['ibnsina'],['fahreddinrazi']);
  K('ibnhaldun','İbn Haldun',1332,1406,0,'Tunus',36.81,10.18,9,'Tarih ve toplum felsefesi','Devletlerin neden doğup çöktüğünü dayanışma bağıyla (asabiyet) açıkladı; toplum bilimini kurmaya girişti.',['ibnrusd','gazzali']);
  K('mollasadra','Molla Sadra',1571,1640,1,'Şiraz',29.61,52.54,9,'Aşkın hikmet','Öz değil varlık önceliklidir ve varlık sürekli yoğunlaşan bir harekettir, dedi.',['ibnsina','suhreverdi','ibnarabi'],['suhreverdi']);
  /* 10 */
  K('eriugena','Johannes Eriugena',815,877,1,'Laon',49.56,3.62,10,'Hristiyan Yeni Platonculuğu','Karolenj sarayında Yunanca bilen İrlandalı. Doğayı Tanrı’dan çıkıp ona dönen bir bütün olarak düşündü.',['augustinus','proklos']);
  K('anselm','Canterburyli Anselm',1033,1109,0,'Canterbury',51.28,1.08,10,'Skolastik','“Anlamak için inanıyorum” dedi; Tanrı’nın varlığını yalnızca kavramından çıkarmayı denedi.',['augustinus','boethius']);
  K('abelard','Petrus Abelardus',1079,1142,0,'Paris',48.85,2.35,10,'Skolastik','Tartışmayı yöntem yaptı. Tümeller kavgasında orta yolu açtı, ahlakta niyeti öne çıkardı.',['aristoteles','boethius']);
  K('hildegard','Bingenli Hildegard',1098,1179,0,'Bingen',49.97,7.9,10,'Mistik düşünce','Başrahibe, hekim, besteci. İnsanı evrenin küçük bir örneği olarak gördü ve papalara mektup yazdı.',['augustinus']);
  K('heloise','Héloïse',1100,1164,1,'Paris',48.85,2.35,10,'Ahlak düşüncesi','Mektuplarında sevginin karşılıksızlığını ve niyetin önemini Abelardus’tan önce ve ondan cesur savundu.',['cicero','seneca']);
  /* 11 */
  K('albertus','Büyük Albert',1200,1280,1,'Köln',50.94,6.96,11,'Skolastik','Aristoteles’in bütün yapıtlarını Latin dünyasına açıkladı; bitkileri ve hayvanları kendi gözüyle inceledi.',['aristoteles','ibnsina','ibnrusd']);
  K('rogerbacon','Roger Bacon',1219,1292,1,'Oxford',51.75,-1.26,11,'Doğa felsefesi','Matematiğin ve deneyimin bilgideki yerini savunan Fransisken; optiği İbnü’l-Heysem’den öğrendi.',['ibnheysem','aristoteles']);
  K('aquinas','Thomas Aquinas',1225,1274,1,'Paris',48.85,2.35,11,'Skolastik','İnanç ile aklı aynı kaynaktan çıkan iki ırmak gibi gördü; Aristoteles’le büyük bir teoloji binası kurdu.',['aristoteles','augustinus','ibnsina','ibnmeymun','albertus','ibnrusd'],['ibnrusd']);
  K('scotus','Duns Scotus',1266,1308,1,'Oxford',51.75,-1.26,11,'Skolastik','“İnce doktor.” İradeyi aklın önüne koydu ve her bireyi biricik kılan bir “buluk” olduğunu söyledi.',['augustinus','ibnsina'],['aquinas']);
  K('eckhart','Meister Eckhart',1260,1328,1,'Köln',50.94,6.96,11,'Alman mistisizmi','Halka Almanca vaaz etti: Benlikten boşalırsan Tanrı içinde doğar. Görüşleri mahkûm edildi.',['plotinos','albertus']);
  K('ockham','Ockhamlı William',1287,1347,1,'Münih',48.14,11.58,11,'Adcılık','Gereksiz varlıkları ayıkladı: Yalnızca tekiller vardır. Papa’yla çatışıp imparatora sığındı.',['aristoteles'],['scotus','aquinas']);
  /* 12 */
  K('cusanus','Nicolaus Cusanus',1401,1464,0,'Brixen',46.72,11.66,12,'Rönesans Platonculuğu','Bilgisizliğini bilen bilgelik: Sonsuz evrenin merkezi her yerde, çevresi hiçbir yerdedir.',['plotinos','eckhart']);
  K('ficino','Marsilio Ficino',1433,1499,0,'Floransa',43.77,11.26,12,'Rönesans Platonculuğu','Medici parasıyla Platon’un bütün yapıtlarını Latinceye çevirdi.',['platon','plotinos']);
  K('erasmus','Erasmus',1466,1536,1,'Basel',47.56,7.59,12,'Hümanizm','Matbaanın ilk büyük yazarı. Kiliseyi alayla eleştirdi, ama Luther’in kopuşuna katılmadı.',['cicero'],[]);
  K('machiavelli','Machiavelli',1469,1527,0,'Floransa',43.77,11.26,12,'Siyaset felsefesi','Siyaseti olması gerektiği gibi değil olduğu gibi anlattı; işkence ve sürgünden sonra Prens’i yazdı.',['cicero'],['platon','cicero']);
  K('kopernik','Kopernik',1473,1543,0,'Frombork',54.36,19.68,12,'Bilim devrimi','Yer’i merkezden kaldırıp gezegenler arasına yerleştirdi.',['tusi'],['aristoteles']);
  K('more','Thomas More',1478,1535,0,'Londra',51.51,-0.13,12,'Hümanizm','Çitlenen tarlalardan kovulan köylülere bakıp özel mülkiyetin olmadığı Ütopya adasını kurguladı.',['platon','erasmus']);
  K('montaigne','Montaigne',1533,1592,0,'Bordeaux',44.84,-0.58,12,'Şüphecilik','Din savaşlarının ortasında kulesine çekilip kendini inceledi: “Ne biliyorum?”',['sekstos','seneca','lucretius']);
  K('bruno','Giordano Bruno',1548,1600,0,'Roma',41.9,12.5,12,'Rönesans doğa felsefesi','Sonsuz evreni ve sayısız dünyayı savunan gezgin rahip. Roma’da yakıldı.',['cusanus','kopernik','lucretius'],['aristoteles']);
  K('fbacon','Francis Bacon',1561,1626,0,'Londra',51.51,-0.13,12,'Deneycilik','Bilgiyi yarar için, ortaklaşa ve deneyle üretmeyi önerdi; zihnin putlarını sıraladı.',[],['aristoteles']);
  K('galileo','Galileo Galilei',1564,1642,0,'Floransa',43.77,11.26,12,'Bilim devrimi','Teleskobu göğe çevirdi, doğayı matematik diliyle okudu, Engizisyon önünde geri adım attı.',['kopernik'],['aristoteles']);
  /* 13 */
  K('descartes','René Descartes',1596,1650,0,'Amsterdam',52.37,4.9,13,'Akılcılık','Her şeyden kuşkulanıp sarsılmaz bir nokta buldu: Düşünüyorum, öyleyse varım.',['augustinus','galileo'],['aristoteles','montaigne']);
  K('elisabeth','Bohemyalı Elisabeth',1618,1680,0,'Lahey',52.08,4.3,13,'Descartes’ın eleştirmeni','Sürgündeki prenses. Descartes’a en zor soruyu sordu: Maddesiz ruh bedeni nasıl iter?',['descartes'],['descartes']);
  K('pascal','Blaise Pascal',1623,1662,0,'Paris',48.85,2.35,13,'Din felsefesi','Matematik dehası. İnsanı “düşünen kamış” diye tanımladı, aklın sınırında bir bahis önerdi.',['montaigne','augustinus'],['descartes']);
  K('spinoza','Baruch Spinoza',1632,1677,0,'Lahey',52.08,4.3,13,'Akılcılık','Tanrı ile doğayı bir saydı. Cemaatinden atıldı, mercek yontarak yaşadı, düşünce özgürlüğünü savundu.',['descartes','ibnmeymun','hobbes'],['descartes']);
  K('malebranche','Nicolas Malebranche',1638,1715,0,'Paris',48.85,2.35,13,'Vesilecilik','Nedenlerin gerçekte Tanrı’nın eylemi için birer vesile olduğunu savundu.',['descartes','augustinus']);
  K('leibniz','G. W. Leibniz',1646,1716,0,'Hannover',52.37,9.73,13,'Akılcılık','Evreni penceresiz ama uyumlu monadlarla kurdu; ikili sayıları ve hesap makinesini düşündü.',['descartes','aristoteles'],['locke','spinoza']);
  /* 14 */
  K('hobbes','Thomas Hobbes',1588,1679,0,'Londra',51.51,-0.13,14,'Toplum sözleşmesi','İç savaşı gördü ve devleti korkunun çocuğu saydı: Güvenlik için haklarımızı egemene devrederiz.',['galileo','fbacon'],['aristoteles','descartes']);
  K('locke','John Locke',1632,1704,0,'Londra',51.51,-0.13,14,'Deneycilik, liberalizm','Zihin boş bir kâğıttır, onu deneyim doldurur. Yönetim, hakları korumazsa halk onu değiştirebilir.',['descartes','fbacon'],['descartes','hobbes']);
  K('newton','Isaac Newton',1643,1727,0,'Cambridge',52.2,0.12,14,'Bilim devrimi','Göğü ve yeri aynı yasayla açıkladı; Aydınlanma’nın “her şey yasaya bağlıdır” güvenini doğurdu.',['galileo','descartes'],['descartes']);
  K('berkeley','George Berkeley',1685,1753,0,'Dublin',53.35,-6.26,14,'Deneycilik, idealizm','Var olmak algılanmaktır. Maddeyi değil, algıdan bağımsız madde düşüncesini reddetti.',['locke','malebranche'],['locke']);
  K('hume','David Hume',1711,1776,0,'Edinburgh',55.95,-3.19,14,'Deneycilik, şüphecilik','Neden–sonuç bağının alışkanlık, benliğin algılar demeti, aklın tutkuların hizmetkârı olduğunu savundu.',['locke','berkeley','newton','sekstos'],['descartes']);
  /* 15 */
  K('vico','Giambattista Vico',1668,1744,0,'Napoli',40.85,14.27,15,'Tarih felsefesi','İnsan ancak kendi yaptığını tam bilebilir; öyleyse en iyi bileceği şey tarihtir.',['platon','fbacon'],['descartes']);
  K('montesquieu','Montesquieu',1689,1755,0,'Bordeaux',44.84,-0.58,15,'Aydınlanma','Yasaların ruhunu iklimde, ticarette ve törelerde aradı; gücü güçle durdurmayı önerdi.',['locke'],['hobbes']);
  K('voltaire','Voltaire',1694,1778,0,'Paris',48.85,2.35,15,'Aydınlanma','Hoşgörünün keskin kalemi. İngiltere sürgününde Newton ve Locke’u tanıyıp Fransa’ya taşıdı.',['locke','newton'],['leibniz','pascal']);
  K('amo','Anton Wilhelm Amo',1703,1759,1,'Halle',51.48,11.97,15,'Aydınlanma','Bugünkü Gana’da doğdu, çocukken Avrupa’ya götürüldü, Alman üniversitelerinde felsefe okuttu.',['leibniz'],['descartes']);
  K('rousseau','Jean-Jacques Rousseau',1712,1778,0,'Cenevre',46.2,6.15,15,'Toplum sözleşmesi','Uygarlığın eşitsizlik ürettiğini söyledi; özgürlüğü kendi koyduğumuz yasaya uymakta buldu.',['locke','montaigne'],['hobbes','voltaire']);
  K('diderot','Denis Diderot',1713,1784,0,'Paris',48.85,2.35,15,'Aydınlanma','Bıçakçı ustasının oğlu. Bütün bilgileri ve zanaatları herkese açan Ansiklopedi’yi yönetti.',['fbacon','locke','spinoza']);
  K('smith','Adam Smith',1723,1790,0,'Glasgow',55.86,-4.25,15,'İskoç Aydınlanması','Ahlakı duygudaşlığa dayandırdı; iş bölümünün zenginliğini ve insanı köreltişini aynı kitapta yazdı.',['hume']);
  K('gouges','Olympe de Gouges',1748,1793,0,'Paris',48.85,2.35,15,'Aydınlanma','Devrim bildirgesinin unuttuğu yarıyı hatırlattı: Kadın ve Kadın Yurttaş Hakları Bildirgesi.',['rousseau'],['rousseau']);
  K('wollstonecraft','Mary Wollstonecraft',1759,1797,0,'Londra',51.51,-0.13,15,'Aydınlanma, feminizm','Kadınların doğuştan değil eğitimsiz bırakıldıkları için geri kaldığını savundu.',['locke','rousseau'],['rousseau']);
  /* 16-17 */
  K('kant','Immanuel Kant',1724,1804,0,'Königsberg',54.71,20.51,16,'Eleştirel felsefe','Zihin dünyayı ayna gibi yansıtmaz, kurar. İnsanı hiçbir zaman yalnızca araç olarak kullanma.',['hume','leibniz','rousseau','newton'],['hume','leibniz']);
  K('fichte','J. G. Fichte',1762,1814,0,'Jena',50.93,11.59,17,'Alman idealizmi','Felsefeyi benin özgür eylemiyle başlattı; işgal altındaki Berlin’de ulusa seslendi.',['kant']);
  K('hegel','G. W. F. Hegel',1770,1831,0,'Berlin',52.52,13.4,17,'Alman idealizmi','Gerçek bir süreçtir. Akıl tarihte çelişkilerle ilerler; özgürlük bilinci adım adım büyür.',['kant','fichte','schelling','herakleitos','aristoteles'],['kant']);
  K('schelling','F. W. J. Schelling',1775,1854,0,'Münih',48.14,11.58,17,'Alman idealizmi','Doğayı uyuyan tin olarak gördü; sanatı felsefenin en yüksek organı saydı.',['fichte','spinoza','bruno'],['hegel']);
  /* 18 */
  K('bentham','Jeremy Bentham',1748,1832,0,'Londra',51.51,-0.13,18,'Faydacılık','Yasaları tek ölçüyle tarttı: en çok kişinin en büyük mutluluğu.',['hume','epikuros']);
  K('comte','Auguste Comte',1798,1857,0,'Paris',48.85,2.35,18,'Pozitivizm','İnsanlık teolojik ve metafizik evrelerden pozitif evreye geçiyor, dedi; sosyolojiye adını verdi.',['montesquieu','hume']);
  K('feuerbach','Ludwig Feuerbach',1804,1872,0,'Nürnberg',49.45,11.08,18,'Materyalizm','Tanrı insanı değil insan Tanrı’yı yarattı: en iyi yanlarını göğe yansıttı.',['hegel'],['hegel']);
  K('mill','John Stuart Mill',1806,1873,0,'Londra',51.51,-0.13,18,'Faydacılık, liberalizm','Özgürlüğün sınırını başkasına zararda çizdi; hazları niteliğe göre ayırdı, kadınların oy hakkını savundu.',['bentham','comte','htaylor'],['bentham']);
  K('htaylor','Harriet Taylor Mill',1807,1858,0,'Londra',51.51,-0.13,18,'Feminizm, liberalizm','Kadınların oy ve çalışma hakkını savundu; Mill’in özgürlük düşüncesinin ortağıydı.',['wollstonecraft']);
  K('darwin','Charles Darwin',1809,1882,0,'Londra',51.51,-0.13,18,'Evrim kuramı','Türlerin doğal seçilimle değiştiğini gösterdi; insanın doğadaki yerini kökten yeniden sordurdu.',[],['aristoteles']);
  K('marx','Karl Marx',1818,1883,0,'Londra',51.51,-0.13,18,'Tarihsel materyalizm','Fikirleri üretim ilişkilerinden okumayı önerdi. Emeğin neden emekçiye yabancılaştığını sordu.',['hegel','feuerbach','smith','epikuros'],['hegel','feuerbach']);
  K('engels','Friedrich Engels',1820,1895,0,'Manchester',53.48,-2.24,18,'Tarihsel materyalizm','Fabrikatör oğlu. Manchester işçilerinin yaşamını belgeledi, Marx’ın yol arkadaşı oldu.',['hegel','feuerbach']);
  K('spencer','Herbert Spencer',1820,1903,0,'Londra',51.51,-0.13,18,'Evrimcilik','Evrimi toplumdan ahlaka her şeye yaydı; “en uygunun hayatta kalması” sözü onundur.',['comte','darwin']);
  /* 19 */
  K('schopenhauer','Arthur Schopenhauer',1788,1860,0,'Frankfurt',50.11,8.68,19,'Kötümserlik','Dünyanın özü kör bir istemedir. Kurtuluş sanatta, merhamette ve isteği dindirmektedir.',['kant','platon','buda'],['hegel']);
  K('kierkegaard','Søren Kierkegaard',1813,1855,0,'Kopenhag',55.68,12.57,19,'Varoluş düşüncesi','Sistemlerin unuttuğu tek kişiyi hatırlattı: Kaygı, özgürlüğün baş dönmesidir.',['sokrates','hegel'],['hegel']);
  K('nietzsche','Friedrich Nietzsche',1844,1900,0,'Basel',47.56,7.59,19,'Değerler eleştirisi','Tanrı’nın ölümünü bir zafer değil büyük bir sorumluluk olarak duyurdu; değerlerin soyağacını çıkardı.',['schopenhauer','herakleitos'],['platon','kant','schopenhauer']);
  /* 20 */
  K('davudkayseri','Davud-i Kayseri',1260,1350,1,'İznik',40.43,29.72,20,'Tasavvuf metafiziği','Orhan Gazi’nin İznik’te kurduğu medresenin ilk müderrisi; İbn Arabi yorumcusu.',['ibnarabi','ibnsina']);
  K('kinalizade','Kınalızade Ali',1510,1572,1,'İstanbul',41.01,28.97,20,'Osmanlı ahlak felsefesi','Ahlâk-ı Alâî adlı Türkçe ahlak kitabında devleti bir adalet dairesi olarak anlattı.',['tusi','aristoteles','gazzali']);
  K('katipcelebi','Kâtip Çelebi',1609,1657,0,'İstanbul',41.01,28.97,20,'Osmanlı düşüncesi','Medreselerde akli bilimlerin azalmasını eleştirdi, coğrafya ve kaynakça alanında dev yapıtlar verdi.',['ibnhaldun','gazzali']);
  K('namikkemal','Namık Kemal',1840,1888,0,'İstanbul',41.01,28.97,20,'Genç Osmanlılar','Hürriyet ve vatan sözcüklerine siyasi anlamını verdi; meşveret ile halk egemenliğini buluşturmaya çalıştı.',['montesquieu','rousseau']);
  K('fatmaaliye','Fatma Aliye',1862,1936,0,'İstanbul',41.01,28.97,20,'Osmanlı kadın düşüncesi','İlk Osmanlı kadın romancılarından. Kadının eğitimini ve toplumdaki yerini savundu, filozofların yaşamlarını yazdı.');
  K('rizatevfik','Rıza Tevfik',1869,1949,0,'İstanbul',41.01,28.97,20,'Osmanlı felsefeciliği','“Filozof Rıza” diye anıldı; felsefe terimlerini Türkçeye yerleştiren ders kitapları yazdı.',['spencer','mill']);
  K('gokalp','Ziya Gökalp',1876,1924,0,'İstanbul',41.01,28.97,20,'Toplum felsefesi','Kültür ile uygarlığı ayırdı; sosyolojiyi Türkiye’de üniversite dersi yaptı.',['comte','namikkemal']);
  K('bahatevfik','Baha Tevfik',1884,1914,0,'İstanbul',41.01,28.97,20,'Materyalizm','Felsefe dergisi çıkardı, bilimsel materyalizmi ve bireyciliği savundu, feminizm üzerine kitap yayımladı.',['nietzsche']);
  K('ulken','Hilmi Ziya Ülken',1901,1974,0,'İstanbul',41.01,28.97,20,'Türkiye’de felsefe','Türk ve İslam düşünce tarihini yazdı, aşk ahlakı kavramını geliştirdi.',['spinoza','gokalp']);
  K('kucuradi','İoanna Kuçuradi',1936,2026,0,'Ankara',39.93,32.86,20,'Etik, insan hakları','Etiği kurallar listesi değil, bilgisi edinilebilir bir alan olarak kurdu; insan hakları eğitimini dünyaya taşıdı.',['kant','nietzsche']);
  /* 21 */
  K('peirce','Charles Sanders Peirce',1839,1914,0,'Cambridge (ABD)',42.37,-71.11,21,'Pragmatizm','Bir düşüncenin anlamı, yol açacağı sonuçlardadır. Göstergebilimin kurucularından.',['kant']);
  K('james','William James',1842,1910,0,'Cambridge (ABD)',42.37,-71.11,21,'Pragmatizm','Doğru, yaşamda işe yarayıp sınanandır; bilinç durmadan akan bir ırmaktır.',['peirce','mill'],['hegel']);
  K('frege','Gottlob Frege',1848,1925,0,'Jena',50.93,11.59,21,'Mantık','Aristoteles’ten sonraki en büyük mantık devrimini yaptı; anlam ile gönderimi ayırdı.',['leibniz'],['mill']);
  K('dewey','John Dewey',1859,1952,0,'New York',40.71,-74.0,21,'Pragmatizm','Düşünmeyi sorun çözme, demokrasiyi ortak yaşama biçimi, okulu küçük bir toplum olarak gördü.',['hegel','james','darwin']);
  K('russell','Bertrand Russell',1872,1970,0,'Cambridge',52.2,0.12,21,'Analitik felsefe','Dilin mantığını çözümleyerek felsefe sorunlarını ayıkladı; savaş karşıtlığı yüzünden hapse girdi.',['frege','hume','leibniz'],['hegel']);
  K('wittgenstein','Ludwig Wittgenstein',1889,1951,0,'Cambridge',52.2,0.12,21,'Dil felsefesi','Önce dilin sınırını çizdi, sonra kendini yanlışladı: Bir sözcüğün anlamı dildeki kullanımıdır.',['frege','russell','schopenhauer'],['russell']);
  K('carnap','Rudolf Carnap',1891,1970,0,'Viyana',48.21,16.37,21,'Mantıksal deneycilik','Sınanamayan önermelerin bilgi vermediğini savundu; Viyana Çevresi’nin sistemcisiydi.',['frege','russell','wittgenstein','comte'],['heidegger']);
  K('popper','Karl Popper',1902,1994,0,'Londra',51.51,-0.13,21,'Eleştirel akılcılık','Bilimi bilim yapan doğrulanması değil, yanlışlanabilir olmasıdır. Açık toplumun savunucusu.',['hume','kant'],['carnap','platon','hegel','marx']);
  K('quine','W. V. O. Quine',1908,2000,0,'Cambridge (ABD)',42.37,-71.11,21,'Analitik felsefe','İnançlarımız tek tek değil, bir ağ olarak deneyimin mahkemesine çıkar.',['carnap','russell','peirce'],['carnap']);
  K('kuhn','Thomas Kuhn',1922,1996,0,'Cambridge (ABD)',42.37,-71.11,21,'Bilim tarihi ve felsefesi','Bilim düz çizgide birikmez; paradigmalar kurulur, bunalıma girer ve devrilir.',['quine'],['popper','carnap']);
  /* 22 */
  K('bergson','Henri Bergson',1859,1941,0,'Paris',48.85,2.35,22,'Yaşam felsefesi','Saatin zamanı ile yaşanan süreyi ayırdı; canlılığı yaratıcı bir atılım olarak düşündü.',['spencer'],['spencer','kant']);
  K('husserl','Edmund Husserl',1859,1938,0,'Freiburg',47.99,7.85,22,'Fenomenoloji','“Şeylerin kendisine dönelim.” Bilincin her zaman bir şeyin bilinci olduğunu gösterdi.',['descartes','kant']);
  K('jaspers','Karl Jaspers',1883,1969,0,'Heidelberg',49.41,8.69,22,'Varoluş felsefesi','Ölüm, acı, suç gibi sınır durumlarında kendimiz oluruz. Eksen Çağı kavramının sahibi.',['kierkegaard','kant']);
  K('heidegger','Martin Heidegger',1889,1976,0,'Freiburg',47.99,7.85,22,'Varlık felsefesi','Varlığın anlamını, dünyaya atılmış ve ölümlü insandan yola çıkarak sordu. Nazi partisine katılması mirasını gölgeler.',['husserl','kierkegaard','aristoteles','nietzsche'],['descartes']);
  K('sartre','Jean-Paul Sartre',1905,1980,0,'Paris',48.85,2.35,22,'Varoluşçuluk','Varoluş özden önce gelir: İnsan önce vardır, sonra seçimleriyle kendini yapar.',['husserl','heidegger','hegel','descartes']);
  K('beauvoir','Simone de Beauvoir',1908,1986,0,'Paris',48.85,2.35,22,'Varoluşçuluk, feminizm','“Kadın doğulmaz, kadın olunur.” Kadının nasıl “öteki” yapıldığını çözümledi.',['sartre','hegel','wollstonecraft','marx']);
  K('merleauponty','Maurice Merleau-Ponty',1908,1961,0,'Paris',48.85,2.35,22,'Fenomenoloji','Dünyayı bedenimizle anlarız; beden sahip olduğumuz bir araç değil, dünyadaki yerimizdir.',['husserl','heidegger'],['descartes']);
  K('camus','Albert Camus',1913,1960,0,'Paris',48.85,2.35,22,'Absürd düşüncesi','Dünya sorumuza susar. Bu saçmalığa boyun eğmeden, umut satın almadan yaşamayı savundu.',['nietzsche','kierkegaard'],['sartre']);
  /* 23 */
  K('adorno','Theodor W. Adorno',1903,1969,0,'Frankfurt',50.11,8.68,23,'Eleştirel kuram','Aydınlanma neden Auschwitz’i önleyemedi? Kültürün bir endüstriye dönüştüğünü gösterdi. Aynı zamanda besteciydi.',['marx','hegel','nietzsche'],['heidegger','popper']);
  K('arendt','Hannah Arendt',1906,1975,0,'New York',40.71,-74.0,23,'Siyaset kuramı','Mülteci olarak totalitarizmi çözümledi; büyük kötülüğün düşünmeyen sıradan insanlarca yapılabildiğini yazdı.',['heidegger','jaspers','aristoteles','augustinus'],['marx']);
  K('rawls','John Rawls',1921,2002,0,'Cambridge (ABD)',42.37,-71.11,23,'Siyaset felsefesi','Adil kurallar, toplumda hangi yere düşeceğini bilmeyen insanların seçeceği kurallardır.',['kant','rousseau','locke'],['mill']);
  K('fanon','Frantz Fanon',1925,1961,0,'Cezayir',36.75,3.06,23,'Sömürgecilik eleştirisi','Martinikli psikiyatr. Sömürgeciliğin insanın kendine bakışını nasıl bozduğunu yazdı.',['sartre','hegel','marx']);
  K('foucault','Michel Foucault',1926,1984,0,'Paris',48.85,2.35,23,'İktidar çözümlemesi','İktidar yalnızca yasaklamaz, üretir: normal, hasta, suçlu dediğimiz insanları da.',['nietzsche','heidegger'],['sartre']);
  K('habermas','Jürgen Habermas',1929,2026,0,'Frankfurt',50.11,8.68,23,'Eleştirel kuram','Demokrasiyi baskısız, gerekçeli konuşmaya dayandırdı; Aydınlanma’yı bitmemiş bir proje saydı.',['kant','adorno','peirce','marx'],['foucault','derrida']);
  K('derrida','Jacques Derrida',1930,2004,0,'Paris',48.85,2.35,23,'Yapısöküm','Metinlerin bastırdığı karşıtlıkları açığa çıkardı: Anlam hiçbir zaman bütünüyle elde değildir.',['heidegger','husserl','nietzsche']);
  /* 24 */
  K('nishida','Nishida Kitaro',1870,1945,0,'Kyoto',35.01,135.77,24,'Kyoto Okulu','Zen deneyimi ile Batı felsefesini buluşturdu; özne ile nesnenin ayrılmadığı saf deneyimden başladı.',['james','hegel','nagarjuna']);
  K('ikbal','Muhammed İkbal',1877,1938,0,'Lahor',31.55,74.34,24,'Modern İslam düşüncesi','Şair ve filozof. İslam düşüncesini hareket, benlik ve yaratıcılık kavramlarıyla yeniden kurmayı denedi.',['bergson','nietzsche','ibnarabi']);
  K('turing','Alan Turing',1912,1954,0,'Manchester',53.48,-2.24,24,'Hesaplama kuramı','“Makineler düşünebilir mi?” sorusunu bir taklit oyununa çevirdi ve bilgisayar çağının sorusunu kurdu.',['russell']);
  K('naess','Arne Næss',1912,2009,0,'Oslo',59.91,10.75,24,'Çevre felsefesi','Doğanın değerini insana yararıyla sınırlamayan “derin ekoloji” kavramını ortaya attı.',['spinoza']);
  K('foot','Philippa Foot',1920,2010,0,'Oxford',51.75,-1.26,24,'Erdem etiği','Tramvay ikilemini ortaya attı; ahlakı yeniden erdemlere ve insan doğasına bağladı.',['aristoteles','aquinas'],['mill']);
  K('wiredu','Kwasi Wiredu',1931,2022,0,'Accra',5.6,-0.19,24,'Afrika felsefesi','Felsefenin ödünç dillerle taşınan varsayımlarını sorguladı: “Kavramsal sömürgesizleştirme.”',['dewey','hume']);
  K('searle','John Searle',1932,2025,0,'Berkeley',37.87,-122.27,24,'Zihin ve dil felsefesi','Çince Odası deneyiyle, simge işlemenin anlamak demek olmadığını savundu.',['frege','wittgenstein'],['turing']);
  K('parfit','Derek Parfit',1942,2017,0,'Oxford',51.75,-1.26,24,'Etik, kişisel özdeşlik','Kişisel özdeşliğin sandığımız kadar önemli olmadığını, henüz doğmamışlara borcumuzu düşündü.',['hume','mill']);
})(ATLAS.dusunurler);
