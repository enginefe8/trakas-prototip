/* =========================================================================
   TRAKAS — MERKEZİ KONUM (81 İL / 973 İLÇE), TESLİMAT VE GPS DOĞRULAMA MOTORU
   Tüm sayfalar (ilan-ver, ilan-duzenle, detay, index) bu dosyayı kullanır.
   ========================================================================= */

(function (window) {
    'use strict';

    const ILCELER = {
        'Adana': ['Aladağ', 'Ceyhan', 'Çukurova', 'Feke', 'İmamoğlu', 'Karaisalı', 'Karataş', 'Kozan', 'Pozantı', 'Saimbeyli', 'Sarıçam', 'Seyhan', 'Tufanbeyli', 'Yumurtalık', 'Yüreğir'],
        'Adıyaman': ['Besni', 'Çelikhan', 'Gerger', 'Gölbaşı', 'Kahta', 'Merkez', 'Samsat', 'Sincik', 'Tut'],
        'Afyonkarahisar': ['Başmakçı', 'Bayat', 'Bolvadin', 'Çay', 'Çobanlar', 'Dazkırı', 'Dinar', 'Emirdağ', 'Evciler', 'Hocalar', 'İhsaniye', 'İscehisar', 'Kızılören', 'Merkez', 'Sandıklı', 'Sinanpaşa', 'Sultandağı', 'Şuhut'],
        'Ağrı': ['Diyadin', 'Doğubayazıt', 'Eleşkirt', 'Hamur', 'Merkez', 'Patnos', 'Taşlıçay', 'Tutak'],
        'Aksaray': ['Ağaçören', 'Eskil', 'Gülağaç', 'Güzelyurt', 'Merkez', 'Ortaköy', 'Sarıyahşi', 'Sultanhanı'],
        'Amasya': ['Göynücek', 'Gümüşhacıköy', 'Hamamözü', 'Merkez', 'Merzifon', 'Suluova', 'Taşova'],
        'Ankara': ['Akyurt', 'Altındağ', 'Ayaş', 'Bala', 'Beypazarı', 'Çamlıdere', 'Çankaya', 'Çubuk', 'Elmadağ', 'Etimesgut', 'Evren', 'Gölbaşı', 'Güdül', 'Haymana', 'Kahramankazan', 'Kalecik', 'Keçiören', 'Kızılcahamam', 'Mamak', 'Nallıhan', 'Polatlı', 'Pursaklar', 'Sincan', 'Şereflikoçhisar', 'Yenimahalle'],
        'Antalya': ['Akseki', 'Aksu', 'Alanya', 'Demre', 'Döşemealtı', 'Elmalı', 'Finike', 'Gazipaşa', 'Gündoğmuş', 'İbradı', 'Kaş', 'Kemer', 'Kepez', 'Konyaaltı', 'Korkuteli', 'Kumluca', 'Manavgat', 'Muratpaşa', 'Serik'],
        'Ardahan': ['Çıldır', 'Damal', 'Göle', 'Hanak', 'Merkez', 'Posof'],
        'Artvin': ['Ardanuç', 'Arhavi', 'Borçka', 'Hopa', 'Kemalpaşa', 'Merkez', 'Murgul', 'Şavşat', 'Yusufeli'],
        'Aydın': ['Bozdoğan', 'Buharkent', 'Çine', 'Didim', 'Efeler', 'Germencik', 'İncirliova', 'Karacasu', 'Karpuzlu', 'Koçarlı', 'Köşk', 'Kuşadası', 'Kuyucak', 'Nazilli', 'Söke', 'Sultanhisar', 'Yenipazar'],
        'Balıkesir': ['Altıeylül', 'Ayvalık', 'Balya', 'Bandırma', 'Bigadiç', 'Burhaniye', 'Dursunbey', 'Edremit', 'Erdek', 'Gömeç', 'Gönen', 'Havran', 'İvrindi', 'Karesi', 'Kepsut', 'Manyas', 'Marmara', 'Savaştepe', 'Sındırgı', 'Susurluk'],
        'Bartın': ['Amasra', 'Kurucaşile', 'Merkez', 'Ulus'],
        'Batman': ['Beşiri', 'Gercüş', 'Hasankeyf', 'Kozluk', 'Merkez', 'Sason'],
        'Bayburt': ['Aydıntepe', 'Demirözü', 'Merkez'],
        'Bilecik': ['Bozüyük', 'Gölpazarı', 'İnhisar', 'Merkez', 'Osmaneli', 'Pazaryeri', 'Söğüt', 'Yenipazar'],
        'Bingöl': ['Adaklı', 'Genç', 'Karlıova', 'Kiğı', 'Merkez', 'Solhan', 'Yayladere', 'Yedisu'],
        'Bitlis': ['Adilcevaz', 'Ahlat', 'Güroymak', 'Hizan', 'Merkez', 'Mutki', 'Tatvan'],
        'Bolu': ['Dörtdivan', 'Gerede', 'Göynük', 'Kıbrıscık', 'Mengen', 'Merkez', 'Mudurnu', 'Seben', 'Yeniçağa'],
        'Burdur': ['Ağlasun', 'Altınyayla', 'Bucak', 'Çavdır', 'Çeltikçi', 'Gölhisar', 'Karamanlı', 'Kemer', 'Merkez', 'Tefenni', 'Yeşilova'],
        'Bursa': ['Büyükorhan', 'Gemlik', 'Gürsu', 'Harmancık', 'İnegöl', 'İznik', 'Karacabey', 'Keles', 'Kestel', 'Mudanya', 'Mustafakemalpaşa', 'Nilüfer', 'Orhaneli', 'Orhangazi', 'Osmangazi', 'Yenişehir', 'Yıldırım'],
        'Çanakkale': ['Ayvacık', 'Bayramiç', 'Biga', 'Bozcaada', 'Çan', 'Eceabat', 'Ezine', 'Gelibolu', 'Gökçeada', 'Lapseki', 'Merkez', 'Yenice'],
        'Çankırı': ['Atkaracalar', 'Bayramören', 'Çerkeş', 'Eldivan', 'Ilgaz', 'Kızılırmak', 'Korgun', 'Kurşunlu', 'Merkez', 'Orta', 'Şabanözü', 'Yapraklı'],
        'Çorum': ['Alaca', 'Bayat', 'Boğazkale', 'Dodurga', 'İskilip', 'Kargı', 'Laçin', 'Mecitözü', 'Merkez', 'Oğuzlar', 'Ortaköy', 'Osmancık', 'Sungurlu', 'Uğurludağ'],
        'Denizli': ['Acıpayam', 'Babadağ', 'Baklan', 'Bekilli', 'Beyağaç', 'Bozkurt', 'Buldan', 'Çal', 'Çameli', 'Çardak', 'Çivril', 'Güney', 'Honaz', 'Kale', 'Merkezefendi', 'Pamukkale', 'Sarayköy', 'Serinhisar', 'Tavas'],
        'Diyarbakır': ['Bağlar', 'Bismil', 'Çermik', 'Çınar', 'Çüngüş', 'Dicle', 'Eğil', 'Ergani', 'Hani', 'Hazro', 'Kayapınar', 'Kocaköy', 'Kulp', 'Lice', 'Silvan', 'Sur', 'Yenişehir'],
        'Düzce': ['Akçakoca', 'Cumayeri', 'Çilimli', 'Gölyaka', 'Gümüşova', 'Kaynaşlı', 'Merkez', 'Yığılca'],
        'Edirne': ['Enez', 'Havsa', 'İpsala', 'Keşan', 'Lalapaşa', 'Meriç', 'Merkez', 'Süloğlu', 'Uzunköprü'],
        'Elazığ': ['Ağın', 'Alacakaya', 'Arıcak', 'Baskil', 'Karakoçan', 'Keban', 'Kovancılar', 'Maden', 'Merkez', 'Palu', 'Sivrice'],
        'Erzincan': ['Çayırlı', 'İliç', 'Kemah', 'Kemaliye', 'Merkez', 'Otlukbeli', 'Refahiye', 'Tercan', 'Üzümlü'],
        'Erzurum': ['Aşkale', 'Aziziye', 'Çat', 'Hınıs', 'Horasan', 'İspir', 'Karaçoban', 'Karayazı', 'Köprüköy', 'Narman', 'Oltu', 'Olur', 'Palandöken', 'Pasinler', 'Pazaryolu', 'Şenkaya', 'Tekman', 'Tortum', 'Uzundere', 'Yakutiye'],
        'Eskişehir': ['Alpu', 'Beylikova', 'Çifteler', 'Günyüzü', 'Han', 'İnönü', 'Mahmudiye', 'Mihalgazi', 'Mihalıççık', 'Odunpazarı', 'Sarıcakaya', 'Seyitgazi', 'Sivrihisar', 'Tepebaşı'],
        'Gaziantep': ['Araban', 'İslahiye', 'Karkamış', 'Nizip', 'Nurdağı', 'Oğuzeli', 'Şahinbey', 'Şehitkamil', 'Yavuzeli'],
        'Giresun': ['Alucra', 'Bulancak', 'Çamoluk', 'Çanakçı', 'Dereli', 'Doğankent', 'Espiye', 'Eynesil', 'Görele', 'Güce', 'Keşap', 'Merkez', 'Piraziz', 'Şebinkarahisar', 'Tirebolu', 'Yağlıdere'],
        'Gümüşhane': ['Kelkit', 'Köse', 'Kürtün', 'Merkez', 'Şiran', 'Torul'],
        'Hakkari': ['Çukurca', 'Derecik', 'Merkez', 'Şemdinli', 'Yüksekova'],
        'Hatay': ['Altınözü', 'Antakya', 'Arsuz', 'Belen', 'Defne', 'Dörtyol', 'Erzin', 'Hassa', 'İskenderun', 'Kırıkhan', 'Kumlu', 'Payas', 'Reyhanlı', 'Samandağ', 'Yayladağı'],
        'Iğdır': ['Aralık', 'Karakoyunlu', 'Merkez', 'Tuzluca'],
        'Isparta': ['Aksu', 'Atabey', 'Eğirdir', 'Gelendost', 'Gönen', 'Keçiborlu', 'Merkez', 'Senirkent', 'Sütçüler', 'Şarkikaraağaç', 'Uluborlu', 'Yalvaç', 'Yenişarbademli'],
        'İstanbul': ['Adalar', 'Arnavutköy', 'Ataşehir', 'Avcılar', 'Bağcılar', 'Bahçelievler', 'Bakırköy', 'Başakşehir', 'Bayrampaşa', 'Beşiktaş', 'Beykoz', 'Beylikdüzü', 'Beyoğlu', 'Büyükçekmece', 'Çatalca', 'Çekmeköy', 'Esenler', 'Esenyurt', 'Eyüpsultan', 'Fatih', 'Gaziosmanpaşa', 'Güngören', 'Kadıköy', 'Kağıthane', 'Kartal', 'Küçükçekmece', 'Maltepe', 'Pendik', 'Sancaktepe', 'Sarıyer', 'Silivri', 'Sultanbeyli', 'Sultangazi', 'Şile', 'Şişli', 'Tuzla', 'Ümraniye', 'Üsküdar', 'Zeytinburnu'],
        'İzmir': ['Aliağa', 'Balçova', 'Bayındır', 'Bayraklı', 'Bergama', 'Beydağ', 'Bornova', 'Buca', 'Çeşme', 'Çiğli', 'Dikili', 'Foça', 'Gaziemir', 'Güzelbahçe', 'Karabağlar', 'Karaburun', 'Karşıyaka', 'Kemalpaşa', 'Kınık', 'Kiraz', 'Konak', 'Menderes', 'Menemen', 'Narlıdere', 'Ödemiş', 'Seferihisar', 'Selçuk', 'Tire', 'Torbalı', 'Urla'],
        'Kahramanmaraş': ['Afşin', 'Andırın', 'Çağlayancerit', 'Dulkadiroğlu', 'Ekinözü', 'Elbistan', 'Göksun', 'Nurhak', 'Onikişubat', 'Pazarcık', 'Türkoğlu'],
        'Karabük': ['Eflani', 'Eskipazar', 'Merkez', 'Ovacık', 'Safranbolu', 'Yenice'],
        'Karaman': ['Ayrancı', 'Başyayla', 'Ermenek', 'Kazımkarabekir', 'Merkez', 'Sarıveliler'],
        'Kars': ['Akyaka', 'Arpaçay', 'Digor', 'Kağızman', 'Merkez', 'Sarıkamış', 'Selim', 'Susuz'],
        'Kastamonu': ['Abana', 'Ağlı', 'Araç', 'Azdavay', 'Bozkurt', 'Cide', 'Çatalzeytin', 'Daday', 'Devrekani', 'Doğanyurt', 'Hanönü', 'İhsangazi', 'İnebolu', 'Küre', 'Merkez', 'Pınarbaşı', 'Seydiler', 'Şenpazar', 'Taşköprü', 'Tosya'],
        'Kayseri': ['Akkışla', 'Bünyan', 'Develi', 'Felahiye', 'Hacılar', 'İncesu', 'Kocasinan', 'Melikgazi', 'Özvatan', 'Pınarbaşı', 'Sarıoğlan', 'Sarız', 'Talas', 'Tomarza', 'Yahyalı', 'Yeşilhisar'],
        'Kırıkkale': ['Bahşili', 'Balışeyh', 'Çelebi', 'Delice', 'Karakeçili', 'Keskin', 'Merkez', 'Sulakyurt', 'Yahşihan'],
        'Kırklareli': ['Babaeski', 'Demirköy', 'Kofçaz', 'Lüleburgaz', 'Merkez', 'Pehlivanköy', 'Pınarhisar', 'Vize'],
        'Kırşehir': ['Akçakent', 'Akpınar', 'Boztepe', 'Çiçekdağı', 'Kaman', 'Merkez', 'Mucur'],
        'Kilis': ['Elbeyli', 'Merkez', 'Musabeyli', 'Polateli'],
        'Kocaeli': ['Başiskele', 'Çayırova', 'Darıca', 'Derince', 'Dilovası', 'Gebze', 'Gölcük', 'İzmit', 'Kandıra', 'Karamürsel', 'Kartepe', 'Körfez'],
        'Konya': ['Ahırlı', 'Akören', 'Akşehir', 'Altınekin', 'Beyşehir', 'Bozkır', 'Cihanbeyli', 'Çeltik', 'Çumra', 'Derbent', 'Derebucak', 'Doğanhisar', 'Emirgazi', 'Ereğli', 'Güneysınır', 'Hadim', 'Halkapınar', 'Hüyük', 'Ilgın', 'Kadınhanı', 'Karapınar', 'Karatay', 'Kulu', 'Meram', 'Sarayönü', 'Selçuklu', 'Seydişehir', 'Taşkent', 'Tuzlukçu', 'Yalıhüyük', 'Yunak'],
        'Kütahya': ['Altıntaş', 'Aslanapa', 'Çavdarhisar', 'Domaniç', 'Dumlupınar', 'Emet', 'Gediz', 'Hisarcık', 'Merkez', 'Pazarlar', 'Simav', 'Şaphane', 'Tavşanlı'],
        'Malatya': ['Akçadağ', 'Arapgir', 'Arguvan', 'Battalgazi', 'Darende', 'Doğanşehir', 'Doğanyol', 'Hekimhan', 'Kale', 'Kuluncak', 'Pütürge', 'Yazıhan', 'Yeşilyurt'],
        'Manisa': ['Ahmetli', 'Akhisar', 'Alaşehir', 'Demirci', 'Gölmarmara', 'Gördes', 'Kırkağaç', 'Köprübaşı', 'Kula', 'Salihli', 'Sarıgöl', 'Saruhanlı', 'Selendi', 'Soma', 'Şehzadeler', 'Turgutlu', 'Yunusemre'],
        'Mardin': ['Artuklu', 'Dargeçit', 'Derik', 'Kızıltepe', 'Mazıdağı', 'Midyat', 'Nusaybin', 'Ömerli', 'Savur', 'Yeşilli'],
        'Mersin': ['Akdeniz', 'Anamur', 'Aydıncık', 'Bozyazı', 'Çamlıyayla', 'Erdemli', 'Gülnar', 'Mezitli', 'Mut', 'Silifke', 'Tarsus', 'Toroslar', 'Yenişehir'],
        'Muğla': ['Bodrum', 'Dalaman', 'Datça', 'Fethiye', 'Kavaklıdere', 'Köyceğiz', 'Marmaris', 'Menteşe', 'Milas', 'Ortaca', 'Seydikemer', 'Ula', 'Yatağan'],
        'Muş': ['Bulanık', 'Hasköy', 'Korkut', 'Malazgirt', 'Merkez', 'Varto'],
        'Nevşehir': ['Acıgöl', 'Avanos', 'Derinkuyu', 'Gülşehir', 'Hacıbektaş', 'Kozaklı', 'Merkez', 'Ürgüp'],
        'Niğde': ['Altunhisar', 'Bor', 'Çamardı', 'Çiftlik', 'Merkez', 'Ulukışla'],
        'Ordu': ['Akkuş', 'Altınordu', 'Aybastı', 'Çamaş', 'Çatalpınar', 'Çaybaşı', 'Fatsa', 'Gölköy', 'Gülyalı', 'Gürgentepe', 'İkizce', 'Kabadüz', 'Kabataş', 'Korgan', 'Kumru', 'Mesudiye', 'Perşembe', 'Ulubey', 'Ünye'],
        'Osmaniye': ['Bahçe', 'Düziçi', 'Hasanbeyli', 'Kadirli', 'Merkez', 'Sumbas', 'Toprakkale'],
        'Rize': ['Ardeşen', 'Çamlıhemşin', 'Çayeli', 'Derepazarı', 'Fındıklı', 'Güneysu', 'Hemşin', 'İkizdere', 'İyidere', 'Kalkandere', 'Merkez', 'Pazar'],
        'Sakarya': ['Adapazarı', 'Akyazı', 'Arifiye', 'Erenler', 'Ferizli', 'Geyve', 'Hendek', 'Karapürçek', 'Karasu', 'Kaynarca', 'Kocaali', 'Pamukova', 'Sapanca', 'Serdivan', 'Söğütlü', 'Taraklı'],
        'Samsun': ['19 Mayıs', 'Alaçam', 'Asarcık', 'Atakum', 'Ayvacık', 'Bafra', 'Canik', 'Çarşamba', 'Havza', 'İlkadım', 'Kavak', 'Ladik', 'Salıpazarı', 'Tekkeköy', 'Terme', 'Vezirköprü', 'Yakakent'],
        'Siirt': ['Baykan', 'Eruh', 'Kurtalan', 'Merkez', 'Pervari', 'Şirvan', 'Tillo'],
        'Sinop': ['Ayancık', 'Boyabat', 'Dikmen', 'Durağan', 'Erfelek', 'Gerze', 'Merkez', 'Saraydüzü', 'Türkeli'],
        'Sivas': ['Akıncılar', 'Altınyayla', 'Divriği', 'Doğanşar', 'Gemerek', 'Gölova', 'Gürün', 'Hafik', 'İmranlı', 'Kangal', 'Koyulhisar', 'Merkez', 'Suşehri', 'Şarkışla', 'Ulaş', 'Yıldızeli', 'Zara'],
        'Şanlıurfa': ['Akçakale', 'Birecik', 'Bozova', 'Ceylanpınar', 'Eyyübiye', 'Halfeti', 'Haliliye', 'Harran', 'Hilvan', 'Karaköprü', 'Siverek', 'Suruç', 'Viranşehir'],
        'Şırnak': ['Beytüşşebap', 'Cizre', 'Güçlükonak', 'İdil', 'Merkez', 'Silopi', 'Uludere'],
        'Tekirdağ': ['Çerkezköy', 'Çorlu', 'Ergene', 'Hayrabolu', 'Kapaklı', 'Malkara', 'Marmaraereğlisi', 'Muratlı', 'Saray', 'Süleymanpaşa', 'Şarköy'],
        'Tokat': ['Almus', 'Artova', 'Başçiftlik', 'Erbaa', 'Merkez', 'Niksar', 'Pazar', 'Reşadiye', 'Sulusaray', 'Turhal', 'Yeşilyurt', 'Zile'],
        'Trabzon': ['Akçaabat', 'Araklı', 'Arsin', 'Beşikdüzü', 'Çarşıbaşı', 'Çaykara', 'Dernekpazarı', 'Düzköy', 'Hayrat', 'Köprübaşı', 'Maçka', 'Of', 'Ortahisar', 'Sürmene', 'Şalpazarı', 'Tonya', 'Vakfıkebir', 'Yomra'],
        'Tunceli': ['Çemişgezek', 'Hozat', 'Mazgirt', 'Merkez', 'Nazımiye', 'Ovacık', 'Pertek', 'Pülümür'],
        'Uşak': ['Banaz', 'Eşme', 'Karahallı', 'Merkez', 'Sivaslı', 'Ulubey'],
        'Van': ['Bahçesaray', 'Başkale', 'Çaldıran', 'Çatak', 'Edremit', 'Erciş', 'Gevaş', 'Gürpınar', 'İpekyolu', 'Muradiye', 'Özalp', 'Saray', 'Tuşba'],
        'Yalova': ['Altınova', 'Armutlu', 'Çınarcık', 'Çiftlikköy', 'Merkez', 'Termal'],
        'Yozgat': ['Akdağmadeni', 'Aydıncık', 'Boğazlıyan', 'Çandır', 'Çayıralan', 'Çekerek', 'Kadışehri', 'Merkez', 'Saraykent', 'Sarıkaya', 'Sorgun', 'Şefaatli', 'Yenifakılı', 'Yerköy'],
        'Zonguldak': ['Alaplı', 'Çaycuma', 'Devrek', 'Ereğli', 'Gökçebey', 'Kilimli', 'Kozlu', 'Merkez']
    };

    const SEHIRLER = Object.keys(ILCELER);

    const TESLIMAT_TIPLERI = [
        {
            value: 'Yüz Yüze',
            label: 'Sadece Yüz Yüze (Elden Teslim)',
            kisa: 'Yüz Yüze',
            aciklama: 'Aynı şehirde kamuya açık bir noktada elden takas.'
        },
        {
            value: 'Yüz Yüze veya Kargo',
            label: 'Yüz Yüze veya Kargo (Şehir Dışı Açık)',
            kisa: 'Elden / Kargo',
            aciklama: 'Elden teslim veya tarafların kendi anlaşmasıyla kargo.'
        }
    ];

    function guvenliMetin(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function turkceTemizle(metin) {
        if (!metin) return '';
        return String(metin).toLocaleLowerCase('tr-TR')
            .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's')
            .replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c')
            .replace(/i̇/g, 'i');
    }

    function ilceTemizle(str) {
        if (!str) return '';
        return String(str)
            .replace(/\b(İlçesi|Ilcesi|Belediyesi|District)\b/gi, '')
            .trim()
            .replace(/\s+/g, ' ')
            .split(' ')
            .map(function (kelime) {
                if (!kelime) return '';
                return kelime.charAt(0).toLocaleUpperCase('tr-TR') + kelime.slice(1).toLocaleLowerCase('tr-TR');
            })
            .join(' ');
    }

    function ilceleriGetir(sehir) {
        return ILCELER[sehir] ? ILCELER[sehir].slice() : [];
    }

    function sehirEslestir(adaylar) {
        for (let i = 0; i < adaylar.length; i++) {
            const ham = (adaylar[i] || '').trim();
            if (!ham) continue;
            const temiz = turkceTemizle(ham)
                .replace(/\b(province|ili|il|buyuksehir|belediyesi|merkez)\b/g, '')
                .replace(/\s+/g, ' ')
                .trim();
            if (!temiz) continue;

            if (temiz === 'icel') return 'Mersin';
            if (temiz === 'afyon') return 'Afyonkarahisar';
            if (temiz === 'izmit') return 'Kocaeli';
            if (temiz === 'adapazari') return 'Sakarya';
            if (temiz === 'antakya') return 'Hatay';

            for (let j = 0; j < SEHIRLER.length; j++) {
                if (temiz === turkceTemizle(SEHIRLER[j])) return SEHIRLER[j];
            }
            for (let j = 0; j < SEHIRLER.length; j++) {
                const sTemiz = turkceTemizle(SEHIRLER[j]);
                const regex = new RegExp('(^|\\s)' + sTemiz + '(\\s|$)');
                if (regex.test(temiz)) return SEHIRLER[j];
            }
        }
        return '';
    }

    // GPS veya eski kayıttan gelen ilçe metnini ilgili ilin resmi ilçe listesiyle eşleştirir
    function ilceEslestir(sehir, adaylar) {
        const liste = ilceleriGetir(sehir);
        if (liste.length === 0) return '';

        const dizi = Array.isArray(adaylar) ? adaylar : [adaylar];
        const sehirTemiz = turkceTemizle(sehir);

        for (let i = 0; i < dizi.length; i++) {
            const ham = (dizi[i] || '').trim();
            if (!ham) continue;

            let temiz = turkceTemizle(ham)
                .replace(/\b(ilcesi|belediyesi|district|suburb)\b/g, '')
                .replace(/\s+/g, ' ')
                .trim();
            if (!temiz) continue;

            // Sık görülen resmi/GPS alternatif isimleri
            if (temiz === 'eyup') temiz = 'eyupsultan';
            if (temiz === 'kazan') temiz = 'kahramankazan';
            if (temiz === 'ondokuzmayis' || temiz === 'ondokuz mayis') temiz = '19 mayis';
            if (temiz.indexOf('eregli') !== -1 && (sehir === 'Zonguldak' || sehir === 'Konya')) temiz = 'eregli';
            if (temiz === 'marmara ereglisi') temiz = 'marmaraereglisi';

            // 1. Tam eşleşme
            for (let j = 0; j < liste.length; j++) {
                if (temiz === turkceTemizle(liste[j])) return liste[j];
            }

            // 2. Kelime içinde geçiş (ör. "Bursa Nilüfer")
            for (let j = 0; j < liste.length; j++) {
                const iTemiz = turkceTemizle(liste[j]);
                if (iTemiz === 'merkez') continue;
                const regex = new RegExp('(^|\\s)' + iTemiz + '(\\s|$)');
                if (regex.test(temiz)) return liste[j];
            }

            // 3. Büyükşehir olmayan illerde il adı gelirse "Merkez" seç
            if (temiz === sehirTemiz && liste.indexOf('Merkez') !== -1) {
                return 'Merkez';
            }
        }
        return '';
    }

    function sehirSelectDoldur(selectEl, seciliSehir, bosMetin, bosDisabled) {
        if (!selectEl) return;
        const placeholder = bosMetin || 'Şehir Seçin';
        const secili = seciliSehir || '';
        const disabledAttr = bosDisabled ? 'disabled' : '';

        let html = '<option value="" ' + disabledAttr + ' ' + (!secili ? 'selected' : '') + '>' + guvenliMetin(placeholder) + '</option>';
        SEHIRLER.forEach(function (sehir) {
            const sel = (secili === sehir) ? 'selected' : '';
            html += '<option value="' + guvenliMetin(sehir) + '" ' + sel + '>' + guvenliMetin(sehir) + '</option>';
        });

        selectEl.innerHTML = html;
    }

    // Seçili ile göre ilçe dropdown'unu doldurur
    function ilceSelectDoldur(selectEl, sehir, seciliIlce, bosMetin, bosDisabled) {
        if (!selectEl) return '';
        const liste = ilceleriGetir(sehir);
        const disabledAttr = bosDisabled !== false ? 'disabled' : '';

        if (!sehir || liste.length === 0) {
            selectEl.disabled = true;
            selectEl.innerHTML = '<option value="" disabled selected>Önce il seçin</option>';
            return '';
        }

        const eslesen = seciliIlce ? ilceEslestir(sehir, seciliIlce) : '';
        const placeholder = bosMetin || 'İlçe Seçin';
        let html = '<option value="" ' + disabledAttr + ' ' + (!eslesen ? 'selected' : '') + '>' + guvenliMetin(placeholder) + '</option>';

        liste.forEach(function (ilce) {
            const sel = (eslesen === ilce) ? 'selected' : '';
            html += '<option value="' + guvenliMetin(ilce) + '" ' + sel + '>' + guvenliMetin(ilce) + '</option>';
        });

        selectEl.disabled = false;
        selectEl.innerHTML = html;
        return eslesen;
    }

    function teslimatSelectDoldur(selectEl, seciliTip) {
        if (!selectEl) return;
        const secili = seciliTip || 'Yüz Yüze';
        let html = '';
        TESLIMAT_TIPLERI.forEach(function (tip) {
            const sel = (secili === tip.value) ? 'selected' : '';
            html += '<option value="' + guvenliMetin(tip.value) + '" ' + sel + '>' + guvenliMetin(tip.label) + '</option>';
        });
        selectEl.innerHTML = html;
    }

    function konumMetni(ilan) {
        if (!ilan) return '';
        const sehir = (ilan.sehir || '').trim();
        const ilce = (ilan.ilce || '').trim();
        if (sehir && ilce) return sehir + ' / ' + ilce;
        if (sehir) return sehir;
        if (ilce) return ilce;
        return '';
    }

    function teslimatBilgi(tipDegeri) {
        for (let i = 0; i < TESLIMAT_TIPLERI.length; i++) {
            if (TESLIMAT_TIPLERI[i].value === tipDegeri) return TESLIMAT_TIPLERI[i];
        }
        return TESLIMAT_TIPLERI[0];
    }

    function teslimatKisa(tipDegeri) {
        return teslimatBilgi(tipDegeri).kisa;
    }

    function aramaMetni(ilan) {
        if (!ilan) return '';
        return [ilan.sehir || '', ilan.ilce || '', ilan.teslimat_tipi || ''].join(' ');
    }

    // iOS Safari, Android Chrome ve PC uyumlu GPS doğrulama (koordinat veritabanına yazılmaz)
    function konumuDogrula() {
        return new Promise(function (resolve, reject) {
            if (!window.isSecureContext) {
                reject(new Error('Konum doğrulaması yalnızca güvenli (HTTPS) bağlantıda çalışır.'));
                return;
            }
            if (!navigator.geolocation) {
                reject(new Error('Tarayıcınız konum doğrulamasını desteklemiyor. İl ve ilçeyi listeden seçebilirsiniz.'));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                async function (pos) {
                    const lat = pos.coords.latitude;
                    const lon = pos.coords.longitude;
                    let sehir = '';
                    let ilce = '';

                    // 1. Birincil kaynak: BigDataCloud
                    try {
                        const res = await fetch(
                            'https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' +
                            encodeURIComponent(lat) + '&longitude=' + encodeURIComponent(lon) + '&localityLanguage=tr'
                        );
                        if (res.ok) {
                            const data = await res.json();
                            const adminList = (data.localityInfo && Array.isArray(data.localityInfo.administrative))
                                ? data.localityInfo.administrative
                                : [];

                            const level4 = adminList.find(function (a) { return a.adminLevel === 4; });
                            const level6 = adminList.find(function (a) { return a.adminLevel === 6; });

                            sehir = sehirEslestir([
                                data.principalSubdivision,
                                level4 && level4.name,
                                data.city
                            ]);

                            if (sehir) {
                                ilce = ilceEslestir(sehir, [
                                    level6 && level6.name,
                                    data.locality,
                                    data.city
                                ]);
                            }
                        }
                    } catch (e) { /* Yedek kaynağa geç */ }

                    // 2. Yedek kaynak: OpenStreetMap Nominatim
                    if (!sehir || !ilce) {
                        try {
                            const res2 = await fetch(
                                'https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=' +
                                encodeURIComponent(lat) + '&lon=' + encodeURIComponent(lon) + '&accept-language=tr'
                            );
                            if (res2.ok) {
                                const data2 = await res2.json();
                                const addr = data2.address || {};
                                if (!sehir) {
                                    sehir = sehirEslestir([addr.province, addr.state, addr.city]);
                                }
                                if (sehir && !ilce) {
                                    ilce = ilceEslestir(sehir, [
                                        addr.town,
                                        addr.county,
                                        addr.city_district,
                                        addr.suburb,
                                        addr.city
                                    ]);
                                }
                            }
                        } catch (e2) { /* Hata aşağıda yakalanır */ }
                    }

                    if (!sehir) {
                        reject(new Error('Konum Türkiye illeriyle eşleştirilemedi. İl ve ilçeyi listeden seçebilirsiniz.'));
                        return;
                    }

                    resolve({
                        sehir: sehir,
                        ilce: ilce,
                        dogrulandi: true
                    });
                },
                function (err) {
                    if (err.code === 1) {
                        reject(new Error('Konum izni reddedildi. Tarayıcı/telefon ayarlarından izin verip tekrar deneyebilir veya il/ilçeyi listeden seçebilirsiniz.'));
                    } else if (err.code === 2) {
                        reject(new Error('Cihaz şu an konum belirleyemedi (masaüstü bilgisayarlarda normaldir). İl ve ilçeyi listeden seçerek devam edebilirsiniz.'));
                    } else if (err.code === 3) {
                        reject(new Error('Konum alınırken süre doldu. Tekrar deneyebilir veya il/ilçeyi listeden seçebilirsiniz.'));
                    } else {
                        reject(new Error('Konum doğrulanamadı. İl ve ilçeyi listeden seçerek devam edebilirsiniz.'));
                    }
                },
                {
                    enableHighAccuracy: false,
                    timeout: 12000,
                    maximumAge: 300000
                }
            );
        });
    }

    window.TrakasKonum = {
        SEHIRLER: SEHIRLER,
        ILCELER: ILCELER,
        TESLIMAT_TIPLERI: TESLIMAT_TIPLERI,
        ilceleriGetir: ilceleriGetir,
        ilceTemizle: ilceTemizle,
        ilceEslestir: ilceEslestir,
        sehirSelectDoldur: sehirSelectDoldur,
        ilceSelectDoldur: ilceSelectDoldur,
        teslimatSelectDoldur: teslimatSelectDoldur,
        konumMetni: konumMetni,
        teslimatBilgi: teslimatBilgi,
        teslimatKisa: teslimatKisa,
        aramaMetni: aramaMetni,
        konumuDogrula: konumuDogrula
    };
})(window);
