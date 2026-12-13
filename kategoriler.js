/* =========================================================================
   TRAKAS — MERKEZİ KATEGORİ, ALT KATEGORİ VE DİNAMİK ÖZELLİK MOTORU
   Tüm sayfalar (ilan-ver, ilan-duzenle, detay, index) bu dosyayı kullanır.
   ========================================================================= */

(function (window) {
    'use strict';

    const DURUM_ELEKTRONIK = [
        'Sıfır / Kutulu',
        'Çok İyi',
        'İyi',
        'Orta / Kozmetik Kusurlu',
        'Arızalı / Parça Niyetine'
    ];

    const DURUM_GIYIM = [
        'Etiketli / Sıfır',
        'Az Kullanılmış',
        'Temiz Kullanılmış',
        'Kullanılmış'
    ];

    const DURUM_GENEL = [
        'Sıfır / Kullanılmamış',
        'Çok İyi',
        'İyi',
        'Kullanılmış'
    ];

    const CINSIYET = ['Erkek', 'Kadın', 'Unisex'];

    const BEDEN_UST = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', 'Standart'];
    const BEDEN_ALT = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', '38', '40', '42'];
    const AYAKKABI_NO = ['35', '36', '37', '38', '39', '40', '40.5', '41', '42', '42.5', '43', '44', '45', '46', '47'];

    const TRAKAS_KATEGORILER = {
        'Elektronik': {
            'Cep Telefonu': [
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Apple', 'Samsung', 'Xiaomi', 'Huawei', 'Oppo', 'Realme', 'Honor', 'Poco', 'OnePlus', 'Nothing', 'Vivo', 'Tecno', 'General Mobile']
                },
                { key: 'Model', label: 'Model', type: 'text', required: true, placeholder: 'Örn: iPhone 13 Pro / Galaxy S23', maxlength: 60 },
                {
                    key: 'Depolama', label: 'Depolama', type: 'select', required: false, allowOther: true,
                    options: ['32 GB', '64 GB', '128 GB', '256 GB', '512 GB', '1 TB']
                },
                { key: 'Pil / Garanti', label: 'Pil / Garanti', type: 'text', required: false, placeholder: 'Örn: Pil %88, TR Cihazı, Kutulu', maxlength: 60 },
                { key: 'Durum', label: 'Kozmetik Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'Bilgisayar & Tablet': [
                {
                    key: 'Tür', label: 'Ürün Türü', type: 'select', required: true,
                    options: ['Laptop / Dizüstü', 'Masaüstü PC', 'Tablet', 'Monitör', 'PC Parçası / Ekipman']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Apple', 'Asus', 'Lenovo', 'HP', 'Dell', 'MSI', 'Acer', 'Monster', 'Casper', 'Huawei', 'Samsung', 'LG', 'Microsoft', 'Logitech', 'Razer']
                },
                { key: 'Model', label: 'Model / Teknik Özellik', type: 'text', required: true, placeholder: 'Örn: MacBook Air M2 16GB / RTX 4060', maxlength: 70 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'Oyun Konsolu & Ekipman': [
                {
                    key: 'Marka', label: 'Marka / Platform', type: 'select', required: true, allowOther: true,
                    options: ['Sony PlayStation', 'Microsoft Xbox', 'Nintendo', 'Steam / Valve', 'Asus ROG', 'Logitech', 'Razer', 'SteelSeries', 'HyperX']
                },
                { key: 'Model', label: 'Model / Sürüm', type: 'text', required: true, placeholder: 'Örn: PS5 Slim Digital / Xbox Series S', maxlength: 60 },
                { key: 'İçerik', label: 'Kutu / Aksesuar', type: 'text', required: false, placeholder: 'Örn: 2 Kol + 3 Oyun', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'Kulaklık & Ses': [
                {
                    key: 'Tür', label: 'Ürün Türü', type: 'select', required: true,
                    options: ['Kulak İçi (TWS)', 'Kulak Üstü', 'Oyuncu Kulaklığı', 'Bluetooth Hoparlör', 'Mikrofon / Ses Kartı']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Apple', 'Samsung', 'Sony', 'JBL', 'Marshall', 'Beats', 'Bose', 'Anker Soundcore', 'Sennheiser', 'Xiaomi', 'Huawei', 'HyperX', 'Razer', 'SteelSeries']
                },
                { key: 'Model', label: 'Model', type: 'text', required: true, placeholder: 'Örn: AirPods Pro 2 / WH-1000XM5', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'Akıllı Saat & Bileklik': [
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Apple', 'Samsung', 'Huawei', 'Xiaomi', 'Garmin', 'Amazfit', 'Honor', 'Oppo']
                },
                { key: 'Model', label: 'Model / Kasa Boyutu', type: 'text', required: true, placeholder: 'Örn: Watch Series 9 45mm', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'Kamera & TV': [
                {
                    key: 'Tür', label: 'Ürün Türü', type: 'select', required: true,
                    options: ['Fotoğraf Makinesi / Lens', 'Aksiyon Kamerası / Drone', 'Televizyon', 'Projeksiyon']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Sony', 'Canon', 'Nikon', 'Fujifilm', 'GoPro', 'DJI', 'LG', 'Samsung', 'Philips', 'TCL', 'Xiaomi']
                },
                { key: 'Model', label: 'Model', type: 'text', required: true, placeholder: 'Örn: Sony A6400 / DJI Mini 3', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'Diğer Elektronik': [
                { key: 'Marka', label: 'Marka', type: 'text', required: false, placeholder: 'Örn: Philips, Anker...', maxlength: 40 },
                { key: 'Model', label: 'Model', type: 'text', required: false, placeholder: 'Model adı', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ]
        },

        'Araç': {
            'Otomobil': [
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Renault', 'Fiat', 'Volkswagen', 'Ford', 'Toyota', 'Honda', 'Hyundai', 'Opel', 'Peugeot', 'BMW', 'Mercedes-Benz', 'Audi', 'Skoda', 'Seat', 'Citroen', 'Dacia', 'Kia', 'Nissan', 'Volvo', 'Togg', 'Chery', 'BYD', 'Cupra', 'Tofaş']
                },
                { key: 'Model', label: 'Model / Seri', type: 'text', required: true, placeholder: 'Örn: Clio 1.0 TCe Touch / Civic 1.6', maxlength: 60 },
                { key: 'Yıl', label: 'Model Yılı', type: 'number', required: true, min: 1960, max: 2027, placeholder: 'Örn: 2020' },
                { key: 'Kilometre', label: 'Kilometre', type: 'number', required: true, min: 0, max: 2000000, placeholder: 'Örn: 85000' },
                {
                    key: 'Yakıt', label: 'Yakıt Tipi', type: 'select', required: true,
                    options: ['Benzin', 'Dizel', 'LPG & Benzin', 'Hibrit', 'Elektrik']
                },
                {
                    key: 'Vites', label: 'Vites Tipi', type: 'select', required: true,
                    options: ['Manuel', 'Otomatik', 'Yarı Otomatik']
                }
            ],
            'Motosiklet': [
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Honda', 'Yamaha', 'Suzuki', 'Kawasaki', 'BMW', 'Ducati', 'KTM', 'Bajaj', 'TVS', 'CFMoto', 'Mondial', 'Arora', 'RKS', 'Vespa', 'Kymco', 'Sym', 'Hero']
                },
                { key: 'Model', label: 'Model', type: 'text', required: true, placeholder: 'Örn: PCX 125 / MT-25 / NK 250', maxlength: 60 },
                { key: 'Yıl', label: 'Model Yılı', type: 'number', required: true, min: 1970, max: 2027, placeholder: 'Örn: 2023' },
                { key: 'Kilometre', label: 'Kilometre', type: 'number', required: true, min: 0, max: 500000, placeholder: 'Örn: 12500' },
                {
                    key: 'Motor Hacmi', label: 'Motor Hacmi', type: 'select', required: false,
                    options: ['50 cc', '51 - 125 cc', '126 - 250 cc', '251 - 600 cc', '600+ cc', 'Elektrikli']
                }
            ],
            'Bisiklet & Scooter': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Şehir Bisikleti', 'Dağ Bisikleti', 'Yol / Yarış Bisikleti', 'Elektrikli Scooter', 'Elektrikli Bisiklet', 'Katlanır Bisiklet']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Bianchi', 'Carraro', 'Salcano', 'Kron', 'Bisan', 'Corelli', 'Mosso', 'Scott', 'Trek', 'Decathlon / Btwin', 'Xiaomi', 'Segway Ninebot', 'Onvo', 'Navee']
                },
                { key: 'Model', label: 'Model / Jant', type: 'text', required: false, placeholder: 'Örn: 28 Jant / Mi Scooter Pro 2', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Yedek Parça & Aksesuar': [
                {
                    key: 'Tür', label: 'Parça Türü', type: 'select', required: true,
                    options: ['Oto Ses / Multimedya', 'Jant / Lastik', 'Motosiklet Kask & Ekipman', 'İç / Dış Aksesuar', 'Mekanik / Kaporta']
                },
                { key: 'Uyumluluk', label: 'Uyumlu Marka / Model', type: 'text', required: false, placeholder: 'Örn: Universal / Golf 7 / L Beden', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ]
        },

        'Giyim & Aksesuar': {
            'Ayakkabı': [
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Nike', 'Adidas', 'New Balance', 'Puma', 'Vans', 'Converse', 'Timberland', 'Salomon', 'Skechers', 'Asics', 'Under Armour', 'Lacoste', 'Tommy Hilfiger', 'Zara', 'Bershka', 'Dr. Martens']
                },
                { key: 'Model', label: 'Model', type: 'text', required: false, placeholder: 'Örn: Air Force 1 / Samba / 530', maxlength: 50 },
                { key: 'Numara', label: 'Numara', type: 'select', required: true, allowOther: true, options: AYAKKABI_NO },
                { key: 'Cinsiyet', label: 'Cinsiyet', type: 'select', required: true, options: CINSIYET },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GIYIM }
            ],
            'Üst Giyim': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Tişört', 'Sweatshirt / Hoodie', 'Gömlek', 'Kazak / Triko', 'Forma']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Nike', 'Adidas', 'Zara', 'Bershka', 'Pull&Bear', 'H&M', 'Mavi', 'LC Waikiki', 'Koton', 'DeFacto', 'Lacoste', 'Tommy Hilfiger', 'Ralph Lauren', 'Calvin Klein', 'Levi\'s', 'Mango', 'Stradivarius', 'The North Face', 'Columbia', 'Carhartt']
                },
                { key: 'Beden', label: 'Beden', type: 'select', required: true, options: BEDEN_UST },
                { key: 'Cinsiyet', label: 'Cinsiyet', type: 'select', required: true, options: CINSIYET },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GIYIM }
            ],
            'Dış Giyim': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Mont / Şişme Mont', 'Ceket', 'Kaban / Trençkot', 'Yağmurluk', 'Yelek']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['The North Face', 'Columbia', 'Nike', 'Adidas', 'Zara', 'Bershka', 'Pull&Bear', 'Mavi', 'Jack & Jones', 'Tommy Hilfiger', 'Mango', 'Massimo Dutti', 'Carhartt']
                },
                { key: 'Beden', label: 'Beden', type: 'select', required: true, options: BEDEN_UST },
                { key: 'Cinsiyet', label: 'Cinsiyet', type: 'select', required: true, options: CINSIYET },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GIYIM }
            ],
            'Alt Giyim': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Kot Pantolon', 'Kargo / Kumaş Pantolon', 'Eşofman Altı', 'Şort', 'Etek']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Levi\'s', 'Mavi', 'Zara', 'Bershka', 'Pull&Bear', 'Nike', 'Adidas', 'H&M', 'Koton', 'Jack & Jones', 'Carhartt', 'Mango']
                },
                { key: 'Beden', label: 'Beden', type: 'select', required: true, allowOther: true, options: BEDEN_ALT },
                { key: 'Cinsiyet', label: 'Cinsiyet', type: 'select', required: true, options: CINSIYET },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GIYIM }
            ],
            'Saat & Takı': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Kol Saati', 'Güneş Gözlüğü', 'Bileklik', 'Kolye', 'Yüzük', 'Diğer Aksesuar']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Casio', 'G-Shock', 'Seiko', 'Tissot', 'Fossil', 'Diesel', 'Tommy Hilfiger', 'Emporio Armani', 'Guess', 'Swatch', 'Ray-Ban', 'Pandora', 'Swarovski']
                },
                { key: 'Cinsiyet', label: 'Cinsiyet', type: 'select', required: true, options: CINSIYET },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GIYIM }
            ],
            'Çanta': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Sırt Çantası', 'Omuz / Postacı Çantası', 'Bel Çantası', 'Laptop Çantası', 'Valiz']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Nike', 'Adidas', 'Eastpak', 'Herschel', 'The North Face', 'Zara', 'Mango', 'Guess', 'Vakko', 'Calvin Klein', 'Tommy Hilfiger', 'Samsonite']
                },
                { key: 'Cinsiyet', label: 'Cinsiyet', type: 'select', required: false, options: CINSIYET },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GIYIM }
            ]
        },

        'Ev & Yaşam': {
            'Küçük Ev Aletleri': [
                {
                    key: 'Tür', label: 'Ürün Türü', type: 'select', required: true,
                    options: ['Kahve Makinesi', 'Süpürge / Robot Süpürge', 'Airfryer / Mutfak Aleti', 'Ütü', 'Kişisel Bakım', 'Diğer']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Dyson', 'Philips', 'Arçelik', 'Bosch', 'Siemens', 'Tefal', 'Karaca', 'Fakir', 'Xiaomi', 'Roborock', 'Delonghi', 'Nespresso', 'Korkmaz', 'Vestel']
                },
                { key: 'Model', label: 'Model', type: 'text', required: false, placeholder: 'Örn: V15 Detect / Airfryer XXL', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'Mobilya & Dekorasyon': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Çalışma Masası / Sandalye', 'Aydınlatma / Lamba', 'Kitaplık / Raf / Dolap', 'Halı / Kilim', 'Dekoratif Obje', 'Diğer']
                },
                { key: 'Marka', label: 'Marka / Malzeme', type: 'text', required: false, placeholder: 'Örn: IKEA, Masif Ahşap...', maxlength: 50 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Mutfak & Sofra': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Termos / Matara', 'Tencere / Tava', 'Yemek / Kahve Takımı', 'Diğer']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: false, allowOther: true,
                    options: ['Stanley', 'Thermos', 'Karaca', 'Korkmaz', 'Tefal', 'Paşabahçe', 'Zwilling', 'IKEA']
                },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Yapı, Bahçe & El Aletleri': [
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: false, allowOther: true,
                    options: ['Bosch', 'Makita', 'DeWalt', 'Black+Decker', 'Einhell', 'Stanley', 'İzeltaş']
                },
                { key: 'Tür', label: 'Ürün Türü', type: 'text', required: true, placeholder: 'Örn: Akülü Matkap, Lokma Takımı', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ]
        },

        'Eğlence & Hobi': {
            'Müzik Aletleri': [
                {
                    key: 'Tür', label: 'Enstrüman / Ekipman', type: 'select', required: true,
                    options: ['Gitar / Bas Gitar', 'Bağlama / Ud', 'Klavye / Piyano', 'Davul / Perküsyon', 'Amfi / Pedal / Stüdyo', 'Diğer']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: false, allowOther: true,
                    options: ['Fender', 'Squier', 'Gibson', 'Epiphone', 'Yamaha', 'Ibanez', 'Cort', 'Roland', 'Casio', 'Marshall', 'Focusrite']
                },
                { key: 'Model', label: 'Model', type: 'text', required: false, placeholder: 'Örn: Stratocaster / C40', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Spor & Outdoor': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Kamp & Çadır', 'Fitness / Ağırlık', 'Raket Sporları', 'Futbol / Basketbol', 'Balıkçılık', 'Diğer']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: false, allowOther: true,
                    options: ['Decathlon / Quechua', 'The North Face', 'Salomon', 'Wilson', 'Nike', 'Adidas', 'Under Armour']
                },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Kitap, Plak & Koleksiyon': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Kitap Seti / Roman', 'Çizgi Roman / Manga', 'Plak / CD / Kaset', 'Koleksiyon / Antika', 'Kart / Figür']
                },
                { key: 'Detay', label: 'Yazar / Seri / Sanatçı', type: 'text', required: false, placeholder: 'Örn: Yüzüklerin Efendisi Seti', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Kutu Oyunu & Hobi': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Kutu Oyunu', 'Lego / Maket', 'Puzzle', 'RC Araç', 'Diğer']
                },
                { key: 'Marka', label: 'Marka / Oyun Adı', type: 'text', required: false, placeholder: 'Örn: Catan, Lego Technic...', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ]
        },

        'Diğer': {
            'Genel': [
                { key: 'Marka / Tür', label: 'Marka veya Ürün Türü', type: 'text', required: false, placeholder: 'İsteğe bağlı', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ]
        }
    };

    // --- YARDIMCI FONKSİYONLAR ---

    function guvenliMetin(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function parseOzellikler(raw) {
        if (!raw) return {};
        if (typeof raw === 'object' && !Array.isArray(raw)) return raw;
        if (typeof raw === 'string') {
            try {
                const parsed = JSON.parse(raw);
                return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
            } catch (e) {
                return {};
            }
        }
        return {};
    }

    function degerFormatla(key, val) {
        if (val === null || val === undefined || String(val).trim() === '') return '';
        if (key === 'Kilometre') {
            const sayi = Number(String(val).replace(/[^\d]/g, ''));
            if (!isNaN(sayi) && String(val).trim() !== '') {
                return sayi.toLocaleString('tr-TR') + ' km';
            }
        }
        return String(val).trim();
    }

    function anaKategoriler() {
        return Object.keys(TRAKAS_KATEGORILER);
    }

    function altKategoriler(anaKat) {
        if (!anaKat || !TRAKAS_KATEGORILER[anaKat]) return [];
        return Object.keys(TRAKAS_KATEGORILER[anaKat]);
    }

    function alanlariGetir(anaKat, altKat) {
        if (!anaKat || !altKat || !TRAKAS_KATEGORILER[anaKat]) return [];
        return TRAKAS_KATEGORILER[anaKat][altKat] || [];
    }

    // Alt kategori dropdown'unu doldurur (ilan-ver ve ilan-duzenle için)
    function altKategoriSelectDoldur(selectEl, anaKat, seciliAltKat) {
        if (!selectEl) return;
        const altlar = altKategoriler(anaKat);
        if (altlar.length === 0) {
            selectEl.innerHTML = '<option value="" disabled selected>Önce ana kategori seçin</option>';
            selectEl.disabled = true;
            return;
        }
        selectEl.disabled = false;
        let html = '<option value="" disabled ' + (!seciliAltKat ? 'selected' : '') + '>Alt Kategori Seçin</option>';
        altlar.forEach(function (alt) {
            const secili = (seciliAltKat === alt) ? 'selected' : '';
            html += '<option value="' + guvenliMetin(alt) + '" ' + secili + '>' + guvenliMetin(alt) + '</option>';
        });
        selectEl.innerHTML = html;

        // Sadece 1 alt kategori varsa (ör. Diğer -> Genel) otomatik seç
        if (!seciliAltKat && altlar.length === 1) {
            selectEl.value = altlar[0];
        }
    }

    // Seçilen alt kategoriye göre dinamik özellik formunu çizer
    function formuCiz(containerId, anaKat, altKat, mevcutOzellikler) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const alanlar = alanlariGetir(anaKat, altKat);
        const mevcut = parseOzellikler(mevcutOzellikler);

        if (alanlar.length === 0) {
            container.innerHTML = '';
            container.classList.add('hidden');
            return;
        }

        container.classList.remove('hidden');

        let html = `
            <div class="bg-slate-50 border border-slate-200 rounded-md p-4 sm:p-5">
                <div class="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-200">
                    <h3 class="text-[11px] font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                        <span class="w-1.5 h-3.5 bg-[#facc15] inline-block rounded-xs"></span>
                        ${guvenliMetin(altKat)} Özellikleri
                    </h3>
                    <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Alıcıların aradığı detaylar</span>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        `;

        alanlar.forEach(function (alan, idx) {
            const inputId = 'ozellik_' + idx;
            const digerId = 'ozellik_diger_' + idx;
            const mevcutDeger = mevcut[alan.key] !== undefined && mevcut[alan.key] !== null ? String(mevcut[alan.key]) : '';
            const zorunluBadge = alan.required
                ? '<span class="text-red-600">*</span>'
                : '<span class="text-slate-400 font-medium normal-case">(İsteğe bağlı)</span>';

            html += `<div>`;
            html += `<label for="${inputId}" class="block text-[11px] font-extrabold text-slate-600 uppercase tracking-wider mb-1.5">${guvenliMetin(alan.label)} ${zorunluBadge}</label>`;

            if (alan.type === 'select') {
                const seceneklerdeVarMi = mevcutDeger !== '' && alan.options.indexOf(mevcutDeger) !== -1;
                const digerSeciliMi = Boolean(alan.allowOther && mevcutDeger !== '' && !seceneklerdeVarMi);

                html += `<div class="relative">`;
                html += `<select id="${inputId}" data-ozellik-key="${guvenliMetin(alan.key)}" data-ozellik-label="${guvenliMetin(alan.label)}" data-ozellik-req="${alan.required ? '1' : '0'}" data-diger-hedef="${digerId}" ${alan.required ? 'required' : ''} onchange="TrakasKategori._digerKontrol(this)" class="w-full bg-white border border-slate-300 px-3.5 py-3 min-h-[46px] rounded outline-none focus:border-[#0f172a] text-base md:text-sm font-semibold text-slate-900 appearance-none cursor-pointer pr-10 transition-colors">`;
                html += `<option value="" ${!mevcutDeger ? 'selected' : ''}>Seçiniz</option>`;

                alan.options.forEach(function (opt) {
                    const sel = (mevcutDeger === opt) ? 'selected' : '';
                    html += `<option value="${guvenliMetin(opt)}" ${sel}>${guvenliMetin(opt)}</option>`;
                });

                if (alan.allowOther) {
                    html += `<option value="__DIGER__" ${digerSeciliMi ? 'selected' : ''}>Diğer (Elle Yaz)</option>`;
                }

                html += `</select>`;
                html += `<div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500"><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M19 9l-7 7-7-7"></path></svg></div>`;
                html += `</div>`;

                if (alan.allowOther) {
                    html += `<input type="text" id="${digerId}" value="${digerSeciliMi ? guvenliMetin(mevcutDeger) : ''}" maxlength="50" placeholder="${guvenliMetin(alan.label)} yazın..." ${digerSeciliMi && alan.required ? 'required' : ''} class="${digerSeciliMi ? '' : 'hidden'} mt-2 w-full bg-white border border-[#0f172a] px-3.5 py-2.5 min-h-[42px] rounded outline-none text-base md:text-sm font-semibold text-slate-900 placeholder-slate-400">`;
                }
            } else if (alan.type === 'number') {
                const temizSayi = mevcutDeger.replace(/[^\d]/g, '');
                html += `<input type="number" id="${inputId}" data-ozellik-key="${guvenliMetin(alan.key)}" data-ozellik-label="${guvenliMetin(alan.label)}" data-ozellik-req="${alan.required ? '1' : '0'}" value="${guvenliMetin(temizSayi)}" ${alan.min !== undefined ? 'min="' + alan.min + '"' : ''} ${alan.max !== undefined ? 'max="' + alan.max + '"' : ''} inputmode="numeric" ${alan.required ? 'required' : ''} placeholder="${guvenliMetin(alan.placeholder || '')}" class="w-full bg-white border border-slate-300 px-3.5 py-3 min-h-[46px] rounded outline-none focus:border-[#0f172a] text-base md:text-sm font-semibold text-slate-900 placeholder-slate-400 transition-colors">`;
            } else {
                html += `<input type="text" id="${inputId}" data-ozellik-key="${guvenliMetin(alan.key)}" data-ozellik-label="${guvenliMetin(alan.label)}" data-ozellik-req="${alan.required ? '1' : '0'}" value="${guvenliMetin(mevcutDeger)}" maxlength="${alan.maxlength || 60}" ${alan.required ? 'required' : ''} placeholder="${guvenliMetin(alan.placeholder || '')}" class="w-full bg-white border border-slate-300 px-3.5 py-3 min-h-[46px] rounded outline-none focus:border-[#0f172a] text-base md:text-sm font-semibold text-slate-900 placeholder-slate-400 transition-colors">`;
            }

            html += `</div>`;
        });

        html += `</div></div>`;
        container.innerHTML = html;
    }

    function _digerKontrol(selectEl) {
        const digerId = selectEl.getAttribute('data-diger-hedef');
        if (!digerId) return;
        const digerInput = document.getElementById(digerId);
        if (!digerInput) return;

        if (selectEl.value === '__DIGER__') {
            digerInput.classList.remove('hidden');
            if (selectEl.getAttribute('data-ozellik-req') === '1') {
                digerInput.required = true;
            }
            digerInput.focus();
        } else {
            digerInput.classList.add('hidden');
            digerInput.required = false;
            digerInput.value = '';
        }
    }

    // Formdaki tüm dinamik özellikleri toplar ve doğrular
    function ozellikleriTopla(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return { ok: true, ozellikler: {} };

        const alanlar = container.querySelectorAll('[data-ozellik-key]');
        const sonuc = {};

        for (let i = 0; i < alanlar.length; i++) {
            const el = alanlar[i];
            const key = el.getAttribute('data-ozellik-key');
            const label = el.getAttribute('data-ozellik-label') || key;
            const zorunlu = el.getAttribute('data-ozellik-req') === '1';
            let deger = (el.value || '').trim();

            if (deger === '__DIGER__') {
                const digerId = el.getAttribute('data-diger-hedef');
                const digerEl = digerId ? document.getElementById(digerId) : null;
                deger = digerEl ? (digerEl.value || '').trim() : '';
                if (!deger && zorunlu) {
                    return { ok: false, hata: 'Lütfen "' + label + '" alanını elle yazın.' };
                }
            }

            if (!deger) {
                if (zorunlu) {
                    return { ok: false, hata: 'Lütfen "' + label + '" bilgisini doldurun.' };
                }
                continue;
            }

            sonuc[key] = deger;
        }

        return { ok: true, ozellikler: sonuc };
    }

    // İlan kartlarında (index.html) görünecek en önemli 2-3 kısa rozeti üretir
    function ozetEtiketleri(ilan, maks) {
        const limit = maks || 3;
        const etiketler = [];
        const oz = parseOzellikler(ilan && ilan.ozellikler);

        if (ilan && ilan.alt_kategori && ilan.alt_kategori !== 'Genel') {
            etiketler.push(ilan.alt_kategori);
        }

        const oncelik = ['Marka', 'Model', 'Numara', 'Beden', 'Depolama', 'Yıl', 'Kilometre', 'Tür', 'Durum'];
        for (let i = 0; i < oncelik.length && etiketler.length < limit; i++) {
            const k = oncelik[i];
            if (oz[k]) {
                const fmt = degerFormatla(k, oz[k]);
                if (fmt && etiketler.indexOf(fmt) === -1) {
                    etiketler.push(fmt);
                }
            }
        }
        return etiketler;
    }

    // Arama kutusu için başlık + açıklama + kategori + tüm özellik değerlerini birleştirir
    function aramaMetniOlustur(ilan) {
        if (!ilan) return '';
        const parcalar = [
            ilan.baslik || '',
            ilan.aciklama || '',
            ilan.kategori || '',
            ilan.alt_kategori || ''
        ];
        const oz = parseOzellikler(ilan.ozellikler);
        Object.keys(oz).forEach(function (k) {
            if (oz[k]) {
                parcalar.push(k);
                parcalar.push(String(oz[k]));
            }
        });
        return parcalar.join(' ').toLocaleLowerCase('tr-TR');
    }

    // detay.html için Sahibinden/Dolap tarzı 2 sütunlu özellik tablosu HTML'i üretir
    function detayTablosuHtml(ilan) {
        if (!ilan) return '';
        const oz = parseOzellikler(ilan.ozellikler);
        const anahtarlar = Object.keys(oz).filter(function (k) {
            return oz[k] !== null && oz[k] !== undefined && String(oz[k]).trim() !== '';
        });

        if (anahtarlar.length === 0 && !ilan.alt_kategori) return '';

        let satirlar = '';
        if (ilan.alt_kategori) {
            satirlar += `
                <div class="flex items-center justify-between gap-3 py-2 px-3 bg-slate-50 rounded-sm border border-slate-200/80">
                    <span class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Alt Kategori</span>
                    <span class="text-xs font-extrabold text-slate-900 text-right">${guvenliMetin(ilan.alt_kategori)}</span>
                </div>`;
        }

        anahtarlar.forEach(function (k) {
            const fmt = degerFormatla(k, oz[k]);
            satirlar += `
                <div class="flex items-center justify-between gap-3 py-2 px-3 bg-slate-50 rounded-sm border border-slate-200/80">
                    <span class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">${guvenliMetin(k)}</span>
                    <span class="text-xs font-extrabold text-slate-900 text-right break-words">${guvenliMetin(fmt)}</span>
                </div>`;
        });

        return `
            <div class="mb-6">
                <h3 class="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-2.5 pb-2 border-b border-slate-200">Ürün Özellikleri</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${satirlar}</div>
            </div>`;
    }

    window.TrakasKategori = {
        KATEGORILER: TRAKAS_KATEGORILER,
        anaKategoriler: anaKategoriler,
        altKategoriler: altKategoriler,
        alanlariGetir: alanlariGetir,
        altKategoriSelectDoldur: altKategoriSelectDoldur,
        formuCiz: formuCiz,
        ozellikleriTopla: ozellikleriTopla,
        ozetEtiketleri: ozetEtiketleri,
        aramaMetniOlustur: aramaMetniOlustur,
        detayTablosuHtml: detayTablosuHtml,
        parseOzellikler: parseOzellikler,
        _digerKontrol: _digerKontrol
    };
})(window);
