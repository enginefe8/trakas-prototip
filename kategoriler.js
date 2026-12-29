/* =========================================================================
   TRAKAS — MERKEZİ KATEGORİ, ALT KATEGORİ VE BAĞIMLI MARKA/MODEL MOTORU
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

    // --- MARKA -> MODEL SÖZLÜKLERİ ---

    const MODELLER_TELEFON = {
        'Apple': ['iPhone 17 Pro Max', 'iPhone 17 Pro', 'iPhone 17 Air', 'iPhone 17', 'iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 16 Plus', 'iPhone 16', 'iPhone 16e', 'iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15 Plus', 'iPhone 15', 'iPhone 14 Pro Max', 'iPhone 14 Pro', 'iPhone 14 Plus', 'iPhone 14', 'iPhone 13 Pro Max', 'iPhone 13 Pro', 'iPhone 13', 'iPhone 13 Mini', 'iPhone 12 Pro Max', 'iPhone 12 Pro', 'iPhone 12', 'iPhone 11', 'iPhone SE (3. Nesil)'],
        'Samsung': ['Galaxy S26 Ultra', 'Galaxy S26+', 'Galaxy S26', 'Galaxy S25 Ultra', 'Galaxy S25+', 'Galaxy S25', 'Galaxy S24 Ultra', 'Galaxy S24+', 'Galaxy S24', 'Galaxy S24 FE', 'Galaxy S23 Ultra', 'Galaxy S23', 'Galaxy S23 FE', 'Galaxy S22', 'Galaxy Z Fold 6', 'Galaxy Z Flip 6', 'Galaxy A56', 'Galaxy A55', 'Galaxy A54', 'Galaxy A35', 'Galaxy A25', 'Galaxy A15', 'Galaxy M34'],
        'Xiaomi': ['Xiaomi 15 Ultra', 'Xiaomi 15', 'Xiaomi 14 Ultra', 'Xiaomi 14', 'Xiaomi 14T Pro', 'Xiaomi 14T', 'Xiaomi 13T Pro', 'Xiaomi 13T', 'Redmi Note 14 Pro+', 'Redmi Note 14 Pro', 'Redmi Note 14', 'Redmi Note 13 Pro+', 'Redmi Note 13 Pro', 'Redmi Note 13', 'Redmi Note 12 Pro', 'Redmi 14C', 'Redmi 13C'],
        'Google': ['Pixel 9 Pro XL', 'Pixel 9 Pro', 'Pixel 9', 'Pixel 8 Pro', 'Pixel 8', 'Pixel 8a', 'Pixel 7 Pro'],
        'Huawei': ['Pura 70 Ultra', 'Pura 70 Pro', 'Pura 70', 'Mate 60 Pro', 'P60 Pro', 'P50 Pro', 'Nova 12s', 'Nova 12i', 'Nova 11', 'Nova Y91'],
        'Oppo': ['Reno 12 Pro', 'Reno 12', 'Reno 11 F', 'Reno 11', 'Find X7 Ultra', 'A78', 'A60', 'A58', 'A38'],
        'Realme': ['GT 6', 'GT 6T', '12 Pro+', '12 Pro', '12+', '11 Pro', 'C67', 'C65', 'C55', 'C53'],
        'Honor': ['Magic 7 Pro', 'Magic 6 Pro', 'Honor 200 Pro', 'Honor 200', 'Honor 90', 'X9b', 'X8b', 'X7b'],
        'Poco': ['F6 Pro', 'F6', 'F5 Pro', 'F5', 'X7 Pro', 'X6 Pro', 'X6', 'X5 Pro', 'M6 Pro', 'C65'],
        'OnePlus': ['OnePlus 13', 'OnePlus 12', 'OnePlus 12R', 'OnePlus 11', 'Nord 4', 'Nord 3', 'Nord CE 4'],
        'Nothing': ['Phone (3)', 'Phone (2a) Plus', 'Phone (2a)', 'Phone (2)', 'Phone (1)', 'CMF Phone 1'],
        'Vivo': ['X100 Pro', 'V40', 'V30', 'V29', 'Y36', 'Y28', 'Y27'],
        'Tecno': ['Camon 30 Pro', 'Camon 30', 'Camon 20 Pro', 'Pova 6 Pro', 'Spark 20 Pro+', 'Spark 20'],
        'Motorola': ['Edge 50 Pro', 'Edge 50 Fusion', 'Razr 50', 'Moto G84'],
        'General Mobile': ['GM Phoenix 5G', 'GM 24 Pro', 'GM 23', 'GM 23 SE', 'GM 22 Plus']
    };

    const MODELLER_BILGISAYAR = {
        'Apple': ['MacBook Air M4', 'MacBook Air M3', 'MacBook Air M2', 'MacBook Air M1', 'MacBook Pro M4', 'MacBook Pro M3', 'MacBook Pro M2', 'MacBook Pro M1', 'iPad Pro', 'iPad Air', 'iPad (10. Nesil)', 'iPad Mini', 'iMac', 'Mac Mini', 'Mac Studio'],
        'Asus': ['ROG Strix', 'ROG Zephyrus', 'TUF Gaming A15', 'TUF Gaming F15', 'Zenbook', 'Vivobook', 'ExpertBook', 'ProArt', 'TUF Gaming Monitör'],
        'Lenovo': ['Legion Pro', 'Legion 5', 'LOQ', 'IdeaPad Gaming 3', 'IdeaPad Slim', 'ThinkPad', 'Yoga', 'Tab P11 / P12', 'Tab M11'],
        'HP': ['Victus 16', 'Victus 15', 'Omen', 'Pavilion', 'Envy', 'Spectre', 'ProBook', 'EliteBook'],
        'Dell': ['XPS 13 / 15', 'Alienware', 'G15 Gaming', 'Inspiron', 'Latitude', 'Vostro', 'UltraSharp Monitör'],
        'MSI': ['Katana', 'Cyborg', 'Thin GF63', 'Pulse', 'Raider', 'Stealth', 'Modern', 'Prestige'],
        'Acer': ['Nitro 16', 'Nitro 5', 'Nitro V15', 'Predator Helios', 'Aspire 5', 'Aspire 3', 'Swift'],
        'Gigabyte': ['AORUS Gaming', 'Aero', 'G5 / G6 Gaming', 'M27Q / G27Q Monitör'],
        'Monster': ['Abra A5', 'Abra A7', 'Tulpar T5', 'Tulpar T7', 'Semruk', 'Huma'],
        'Casper': ['Excalibur G770', 'Excalibur G870', 'Excalibur G911', 'Nirvana X600', 'Nirvana C550', 'Nirvana C370', 'Via Tablet'],
        'Huawei': ['MateBook D16', 'MateBook D15', 'MateBook D14', 'MateBook 14', 'MateBook X Pro', 'MatePad Pro', 'MatePad 11.5', 'MatePad SE'],
        'Samsung': ['Galaxy Tab S10 Ultra', 'Galaxy Tab S10+', 'Galaxy Tab S9', 'Galaxy Tab S9 FE', 'Galaxy Tab A9+', 'Galaxy Tab A9', 'Galaxy Book', 'Odyssey Monitör'],
        'LG': ['UltraGear Monitör', 'UltraWide Monitör', 'LG Gram'],
        'AOC / BenQ': ['AOC Gaming Monitör', 'BenQ ZOWIE', 'BenQ Mobiuz'],
        'Microsoft': ['Surface Pro', 'Surface Laptop', 'Surface Go'],
        'Logitech': ['G Pro X Superlight', 'G502', 'G305', 'MX Master 3S', 'MX Keys', 'G29 / G923'],
        'Razer': ['Blade 15 / 16', 'DeathAdder V3', 'Viper V3', 'BlackWidow', 'Huntsman']
    };

    const MODELLER_PC_BILESEN = {
        'NVIDIA / GeForce': ['RTX 5090 / 5080', 'RTX 5070 / 5070 Ti', 'RTX 4090 / 4080', 'RTX 4070 / 4070 Super', 'RTX 4060 / 4060 Ti', 'RTX 3080 / 3070', 'RTX 3060 / 3060 Ti'],
        'AMD': ['Ryzen 9 9950X / 7950X', 'Ryzen 7 9800X3D / 7800X3D', 'Ryzen 7 7700X / 5700X3D', 'Ryzen 5 7600 / 7500F', 'Ryzen 5 5600', 'Radeon RX 7900 / 7800 XT', 'Radeon RX 7700 / 6700 XT'],
        'Intel': ['Core Ultra 9 / 7', 'Core i9 14900K / 13900K', 'Core i7 14700K / 13700K', 'Core i5 14600K / 13400F', 'Core i5 12400F'],
        'ASUS': ['ROG Strix Anakart / GPU', 'TUF Gaming Anakart / GPU', 'Prime Anakart', 'ROG Klavye / Mouse'],
        'MSI': ['MAG / MPG Anakart', 'Gaming X / Ventus GPU', 'CoreLiquid Soğutucu', 'PSU / Kasa'],
        'Gigabyte': ['AORUS Anakart / GPU', 'Gaming OC / Windforce GPU'],
        'Corsair': ['Vengeance DDR5 / DDR4 RAM', 'RM / CX Güç Kaynağı', 'iCUE Sıvı Soğutma', 'Kasa / Klavye'],
        'Samsung': ['990 Pro NVMe SSD', '980 Pro NVMe SSD', '970 EVO Plus', '870 EVO SATA'],
        'Kingston / WD': ['KC3000 / Fury Renegade SSD', 'Fury Beast RAM', 'WD Black SN850X'],
        'Logitech': ['G Pro X Superlight 2', 'G502 X', 'G915 / G Pro Klavye', 'MX Master 3S'],
        'Razer': ['DeathAdder V3 Pro', 'Viper V3 Pro', 'Huntsman / BlackWidow'],
        'SteelSeries': ['Apex Pro TKL', 'Aerox / Prime Mouse', 'QcK Prism'],
        'Wraith / Custom': ['Wraith W75 / Esport', 'ATK / VGN / Lamzu Mouse', 'Custom Mekanik Klavye']
    };

    const MODELLER_KONSOL = {
        'Sony PlayStation': ['PS5 Pro', 'PS5 Slim (Diskli)', 'PS5 Slim (Digital)', 'PS5 (Standart)', 'PS5 (Digital)', 'PS4 Pro', 'PS4 Slim', 'PS4', 'PlayStation Portal', 'PS VR2', 'DualSense Edge / Kontrolcü'],
        'Microsoft Xbox': ['Xbox Series X', 'Xbox Series S (1TB)', 'Xbox Series S (512GB)', 'Xbox One X', 'Xbox One S', 'Xbox Elite / Wireless Controller'],
        'Nintendo': ['Switch 2', 'Switch OLED', 'Switch (V2)', 'Switch Lite', 'Pro Controller / Joy-Con'],
        'Steam / Valve': ['Steam Deck OLED', 'Steam Deck LCD'],
        'Asus ROG': ['ROG Ally X', 'ROG Ally Z1 Extreme', 'ROG Ally Z1'],
        'Lenovo': ['Legion Go', 'Legion Go S'],
        'Meta / VR': ['Meta Quest 3', 'Meta Quest 3S', 'Meta Quest 2'],
        'Logitech': ['G29 Direksiyon Seti', 'G923 Direksiyon Seti', 'G Pro X', 'G733'],
        'Thrustmaster / Moza': ['T300 RS GT', 'T248', 'Moza R5 / R9 Bundle'],
        'Razer': ['Kishi', 'Wolverine', 'BlackShark V2', 'Kraken'],
        'SteelSeries': ['Arctis Nova Pro', 'Arctis Nova 7', 'Apex Pro', 'Aerox / Rival'],
        'HyperX': ['Cloud III', 'Cloud II', 'Cloud Alpha', 'QuadCast']
    };

    const MODELLER_KULAKLIK = {
        'Apple': ['AirPods 4', 'AirPods 4 (ANC)', 'AirPods Pro 2', 'AirPods Pro', 'AirPods 3', 'AirPods 2', 'AirPods Max'],
        'Samsung': ['Galaxy Buds 3 Pro', 'Galaxy Buds 3', 'Galaxy Buds 2 Pro', 'Galaxy Buds 2', 'Galaxy Buds FE'],
        'Sony': ['WH-1000XM5', 'WH-1000XM4', 'WF-1000XM5', 'WH-CH720N', 'WH-CH520', 'LinkBuds S', 'SRS-XB Hoparlör'],
        'JBL': ['Tune 520BT', 'Tune 510BT', 'Tune 720BT', 'Tune Beam / Flex', 'Flip 6', 'Charge 5', 'Go 4 / Go 3', 'Clip 5 / Clip 4', 'Xtreme 4 / 3', 'PartyBox'],
        'Marshall': ['Major V', 'Major IV', 'Minor IV / III', 'Emberton II', 'Acton III', 'Stanmore III'],
        'Beats': ['Studio Pro', 'Studio 3', 'Solo 4', 'Solo 3', 'Studio Buds+', 'Fit Pro'],
        'Bose': ['QuietComfort Ultra', 'QuietComfort 45', 'SoundLink Flex', 'SoundLink Revolve'],
        'Anker Soundcore': ['Space One', 'Q30', 'Q20i', 'Liberty 4 NC', 'R50i', 'Motion+ / Motion Boom'],
        'Sennheiser': ['Momentum 4', 'Accentum', 'HD 450BT', 'CX Plus'],
        'Xiaomi': ['Redmi Buds 5 Pro', 'Redmi Buds 5', 'Redmi Buds 4 Pro', 'Redmi Buds 4 Lite'],
        'Huawei': ['FreeBuds Pro 3', 'FreeBuds 6i', 'FreeBuds 5i', 'FreeBuds SE 2', 'FreeClip'],
        'HyperX': ['Cloud III', 'Cloud II', 'Cloud Alpha', 'Cloud Stinger'],
        'Razer': ['BlackShark V2 Pro', 'BlackShark V2 X', 'Barracuda X', 'Kraken V3'],
        'SteelSeries': ['Arctis Nova Pro', 'Arctis Nova 7', 'Arctis Nova 1', 'Arctis 7+'],
        'Rode / Shure': ['Rode NT-USB / PodMic', 'Rode Wireless Go II', 'Shure MV7 / SM7B']
    };

    const MODELLER_SAAT = {
        'Apple': ['Watch Ultra 2', 'Watch Ultra', 'Watch Series 10', 'Watch Series 9', 'Watch Series 8', 'Watch Series 7', 'Watch SE (2. Nesil)', 'Watch SE'],
        'Samsung': ['Galaxy Watch Ultra', 'Galaxy Watch 7', 'Galaxy Watch 6 Classic', 'Galaxy Watch 6', 'Galaxy Watch 5 Pro', 'Galaxy Watch 5', 'Galaxy Watch 4', 'Galaxy Fit 3'],
        'Huawei': ['Watch GT 5 Pro', 'Watch GT 5', 'Watch GT 4', 'Watch GT 3 Pro', 'Watch GT 3', 'Watch Fit 3', 'Watch Fit 2', 'Watch Ultimate', 'Band 9'],
        'Xiaomi': ['Watch S3', 'Watch 2 Pro', 'Watch 2', 'Redmi Watch 4', 'Redmi Watch 3', 'Smart Band 9', 'Smart Band 8'],
        'Garmin': ['Fenix 8 / 7', 'Forerunner 965', 'Forerunner 265 / 255', 'Instinct 2', 'Venu 3', 'Epix'],
        'Amazfit': ['GTR 4', 'GTS 4', 'T-Rex 3 / 2', 'Balance', 'Active', 'Bip 5'],
        'Honor': ['Watch 4', 'Watch GS 3', 'Band 9'],
        'Oppo': ['Watch X', 'Watch Free', 'Band 2']
    };

    const MODELLER_KAMERA_TV = {
        'Sony': ['A7 IV', 'A7 III', 'A6700', 'A6400', 'A6000', 'ZV-E10', 'ZV-1', 'Bravia TV'],
        'Canon': ['EOS R50', 'EOS R10', 'EOS R6', 'EOS M50 Mark II', 'EOS 250D', 'EOS 2000D', 'EOS 90D', 'PowerShot G7 X'],
        'Nikon': ['Z50', 'Z6 II', 'Z30', 'D7500', 'D5600', 'D3500'],
        'Fujifilm': ['X-T5', 'X-T4', 'X-T30 II', 'X-S20', 'X100VI', 'X100V', 'Instax Mini'],
        'GoPro': ['Hero 13 Black', 'Hero 12 Black', 'Hero 11 Black', 'Hero 10 Black', 'Hero 9 Black', 'Max 360'],
        'Insta360': ['X4', 'X3', 'Ace Pro / Ace Pro 2', 'GO 3S', 'Flow Gimbal'],
        'DJI': ['Mini 4 Pro', 'Mini 3 Pro', 'Mini 3', 'Mini 2 SE', 'Air 3', 'Mavic 3', 'Avata 2', 'Osmo Pocket 3', 'Osmo Action 5 Pro / 4', 'Osmo Mobile 6'],
        'LG': ['OLED C4 / C3', 'QNED 4K TV', 'NanoCell 4K TV', 'UHD 4K TV'],
        'Samsung': ['Neo QLED TV', 'QLED 4K TV', 'OLED TV', 'Crystal UHD TV', 'The Freestyle Projeksiyon'],
        'Philips': ['Ambilight OLED', 'Ambilight The One', 'LED 4K TV'],
        'TCL': ['C755 / C745 Mini-LED', 'C655 / C645 QLED', 'P735 / P635 4K TV'],
        'Xiaomi': ['TV A Pro', 'TV P1', 'Smart Projector 2'],
        'Anker Nebula': ['Capsule 3 / Capsule II', 'Mars 3', 'Cosmos']
    };

    const MODELLER_OTOMOBIL = {
        'Renault': ['Clio', 'Megane', 'Taliant', 'Austral', 'Captur', 'Symbol', 'Fluence', 'Kadjar', 'Koleos', 'Scenic', 'Kangoo', 'Broadway'],
        'Fiat': ['Egea Sedan', 'Egea Cross', 'Egea Hatchback', 'Linea', 'Punto', '500 / 500X', 'Panda', 'Doblo', 'Fiorino', 'Albea', 'Palio'],
        'Volkswagen': ['Golf', 'Polo', 'Passat', 'Tiguan', 'T-Roc', 'Taigo', 'T-Cross', 'Jetta', 'Arteon', 'Touareg', 'Caddy', 'Transporter'],
        'Ford': ['Focus', 'Fiesta', 'Puma', 'Kuga', 'Mondeo', 'EcoSport', 'Courier', 'Connect', 'Ranger', 'Mustang'],
        'Toyota': ['Corolla', 'Corolla Cross', 'C-HR', 'Yaris', 'Yaris Cross', 'RAV4', 'Auris', 'Avensis', 'Hilux'],
        'Honda': ['Civic', 'City', 'Jazz', 'HR-V', 'CR-V', 'ZR-V', 'Accord'],
        'Hyundai': ['i20', 'i10', 'i30', 'Bayon', 'Kona', 'Tucson', 'Elantra', 'Accent Blue', 'Accent Era', 'Getz', 'Santa Fe'],
        'Opel': ['Corsa', 'Astra', 'Mokka', 'Crossland', 'Grandland', 'Insignia', 'Combo', 'Vectra'],
        'Peugeot': ['208', '2008', '308', '3008', '408', '508', '5008', '301', 'Rifter', 'Partner'],
        'BMW': ['1 Serisi', '2 Serisi', '3 Serisi', '4 Serisi', '5 Serisi', '7 Serisi', 'X1', 'X2', 'X3', 'X5', 'iX1', 'i4'],
        'Mercedes-Benz': ['A Serisi', 'B Serisi', 'C Serisi', 'CLA', 'E Serisi', 'GLA', 'GLB', 'GLC', 'GLE', 'S Serisi', 'Vito'],
        'Audi': ['A1', 'A3', 'A4', 'A5', 'A6', 'Q2', 'Q3', 'Q5', 'Q7', 'Q8', 'e-tron'],
        'Land Rover': ['Freelander', 'Freelander 2', 'Discovery', 'Discovery Sport', 'Range Rover Evoque', 'Range Rover Velar', 'Range Rover Sport', 'Defender'],
        'Jeep': ['Renegade', 'Compass', 'Avenger', 'Wrangler', 'Grand Cherokee'],
        'Skoda': ['Octavia', 'Superb', 'Fabia', 'Scala', 'Kamiq', 'Karoq', 'Kodiaq', 'Rapid'],
        'Seat': ['Leon', 'Ibiza', 'Arona', 'Ateca', 'Tarraco'],
        'Citroen': ['C3', 'C3 Aircross', 'C4', 'C4 X', 'C5 Aircross', 'C-Elysee', 'Ami', 'Berlingo'],
        'Dacia': ['Duster', 'Sandero', 'Sandero Stepway', 'Jogger', 'Logan', 'Spring', 'Lodgy'],
        'Kia': ['Sportage', 'Stonic', 'Rio', 'Picanto', 'Ceed', 'XCeed', 'Cerato', 'Niro', 'Sorento'],
        'Nissan': ['Qashqai', 'Juke', 'X-Trail', 'Micra', 'Navara', 'Note'],
        'Volvo': ['XC40', 'XC60', 'XC90', 'S60', 'S90', 'V40', 'EX30'],
        'Mini': ['Cooper', 'Countryman', 'Clubman'],
        'Tesla': ['Model Y', 'Model 3', 'Model S', 'Model X'],
        'Togg': ['T10X V1', 'T10X V2', 'T10F'],
        'Chery': ['Omoda 5', 'Tiggo 7 Pro', 'Tiggo 8 Pro'],
        'MG': ['MG4', 'ZS', 'HS'],
        'BYD': ['Atto 3', 'Seal U', 'Dolphin', 'Seal', 'Han'],
        'Cupra': ['Formentor', 'Leon', 'Born', 'Terramar'],
        'Suzuki': ['Vitara', 'Swift', 'Jimny', 'S-Cross'],
        'Mazda': ['Mazda 3', 'CX-3', 'CX-5', 'MX-5'],
        'Alfa Romeo': ['Giulietta', 'Tonale', 'Giulia', 'Junior'],
        'Porsche': ['Macan', 'Cayenne', 'Taycan', '911'],
        'Tofaş': ['Şahin', 'Doğan', 'Kartal', 'Serçe']
    };

    const MODELLER_MOTOSIKLET = {
        'Honda': ['PCX 125', 'Forza 250', 'Dio 110', 'Activa 125', 'ADV 350', 'CB250R', 'CBR250R', 'CBR650R', 'CB650R', 'NC750X', 'Africa Twin', 'CRF 250L / Rally', 'CL250'],
        'Yamaha': ['NMAX 125 / 155', 'XMAX 250', 'MT-25', 'MT-07', 'MT-09', 'YZF-R25', 'YZF-R7', 'Tracer 7 / 9', 'Tenere 700', 'RayZR', 'Delight'],
        'Suzuki': ['GSX-250R', 'GSX-R600', 'GSX-S750', 'V-Strom 250 / 650', 'Burgman', 'Address 125', 'Hayabusa'],
        'Kawasaki': ['Ninja 250 / 400 / 500', 'Ninja ZX-6R', 'Z400', 'Z650', 'Z900', 'Versys 650'],
        'BMW': ['G 310 R / GS', 'F 750 / 850 GS', 'R 1250 GS', 'R 1300 GS', 'S 1000 RR', 'C 400 X / GT'],
        'Ducati': ['Monster', 'Panigale V2 / V4', 'Multistrada', 'Scrambler', 'Diavel'],
        'KTM': ['250 Duke', '390 Duke', '790 Duke', 'RC 250 / 390', '250 / 390 Adventure'],
        'Bajaj': ['Pulsar NS200', 'Pulsar RS200', 'Pulsar N250', 'Dominar 250', 'Dominar 400'],
        'TVS': ['Raider 125', 'Apache RTR 200', 'Jupiter 125', 'Ntorq 125'],
        'CFMoto': ['250NK', '250SR', '450SR', '450NK', '450MT', '250CL-X', '700CL-X', '800MT'],
        'Mondial': ['Drift L 125', 'Wing 50', 'Turismo 50', 'Lavinia Pro', 'Nevada 250', 'X-Treme Max 200'],
        'Arora': ['Cappucino 50 / 125', 'Mojito Pro', 'Freedom 50', 'Safari', 'Verano', 'Max T'],
        'RKS': ['Spontini 110', 'Bitter 50', 'Blazer 50', 'Freccia 150', 'Newlight 125', 'RT 250', 'A250'],
        'Vespa': ['Primavera 50 / 125 / 150', 'Sprint 50 / 125 / 150', 'GTS 125 / 300'],
        'Kymco': ['Agility 125', 'People S', 'DTX 250', 'X-Town 250', 'AK 550'],
        'Sym': ['Jet X 125', 'Fiddle IV', 'Symphony', 'Joymax Z+', 'ADX 125'],
        'Hero': ['Dash 125', 'Xpulse 200', 'Pleasure']
    };

    const MODELLER_BISIKLET = {
        'Bianchi': ['Magma', 'Snap', 'Touring', 'Aspid', 'Aria'],
        'Carraro': ['Sportive 224 / 225 / 227', 'Force 950 / 970', 'Daytona', 'Race 022 / 052', 'Flexi'],
        'Salcano': ['NG 650', 'NG 750', 'City Fun', 'City Life', 'XRS', 'Astro'],
        'Kron': ['XC 100', 'XC 150', 'TX 150', 'RC 1000', 'Fold'],
        'Bisan': ['MTX 7050 / 7300', 'TRX 8100', 'RX 9200', 'Grand Tour'],
        'Corelli': ['Snoop', 'Trivor', 'Felix', 'KR 100 / 200'],
        'Mosso': ['Legarda', 'Wildfire', 'Cavalier', 'Marine'],
        'Scott': ['Aspect', 'Scale', 'Sub Cross', 'Speedster'],
        'Trek': ['Marlin 5 / 6 / 7', 'FX 1 / 2 / 3', 'Domane', 'Dual Sport'],
        'Decathlon / Btwin': ['Rockrider ST 100 / 530 / 540', 'Riverside 120 / 500', 'Triban RC 120 / 500', 'Tilt Katlanır'],
        'Xiaomi': ['Electric Scooter 4 Pro', 'Electric Scooter 4', 'Mi Scooter Pro 2', 'Mi Scooter 3', 'Mi Essential'],
        'Segway Ninebot': ['Max G2', 'Max G30P / G30LP', 'F2 Pro', 'F2', 'E2', 'D28E / D38E'],
        'Onvo': ['OV-007', 'OV-011', 'OV-012', 'OV-012 X Plus', 'OV-110', 'RX-4 / RX-5'],
        'Navee': ['N65', 'V40', 'V50', 'S65']
    };

    const MODELLER_AYAKKABI = {
        'Nike': ['Air Force 1', 'Dunk Low', 'Dunk High', 'Air Jordan 1', 'Air Jordan 4', 'Air Max 90', 'Air Max 97', 'Air Max 270', 'Blazer Mid', 'Pegasus', 'Vomero 5', 'Court Vision', 'Cortez'],
        'Adidas': ['Samba', 'Gazelle', 'Spezial', 'Campus 00s', 'Stan Smith', 'Superstar', 'Forum Low', 'Ultraboost', 'Yeezy 350', 'Ozweego', 'Adi2000'],
        'New Balance': ['530', '550', '9060', '2002R', '327', '574', '990v6', '1906R'],
        'Puma': ['Suede', 'Palermo', 'RS-X', 'Cali', 'Slipstream', 'CA Pro', 'Mayze', 'Future Rider'],
        'Vans': ['Old Skool', 'Sk8-Hi', 'Knu Skool', 'Authentic', 'Era', 'Slip-On'],
        'Converse': ['Chuck Taylor All Star', 'Chuck 70', 'Run Star Hike', 'Run Star Motion', 'One Star'],
        'Timberland': ['6-Inch Premium Bot', 'Euro Sprint', 'Field Trekker', 'Killington'],
        'Salomon': ['XT-6', 'Speedcross', 'ACS Pro', 'X Ultra'],
        'Skechers': ['Arch Fit', 'Uno', 'D\'Lites', 'Go Walk', 'Summits'],
        'Asics': ['Gel-Kayano 14', 'Gel-NYC', 'Gel-1130', 'Gel-Nimbus', 'Gel-Quantum'],
        'Under Armour': ['Charged Pursuit', 'Hovr', 'Curry', 'Assert'],
        'Lacoste': ['L001', 'L003', 'Carnaby', 'Powercourt', 'Lerond'],
        'Tommy Hilfiger': ['Essential Leather', 'Runner', 'Cup Sole', 'Chelsea Bot'],
        'Zara': ['Sneaker', 'Loafer', 'Bot', 'Topuklu'],
        'Bershka': ['Chunky Sneaker', 'Skate', 'Bot'],
        'Dr. Martens': ['1460 Bot', '1461 Oxford', 'Jadon Platform']
    };

    const MODELLER_EV_ALETLERI = {
        'Dyson': ['V15 Detect', 'V12 Detect Slim', 'V11', 'V8', 'Gen5detect', 'Airwrap', 'Supersonic', 'Airstrait', 'Purifier'],
        'Philips': ['Airfryer XXL', 'Airfryer 3000 / 5000', 'LatteGo Kahve Makinesi', 'Marathon Ultimate', 'SpeedPro Max', 'Azur Ütü', 'Lumea'],
        'Arçelik': ['Telve Türk Kahvesi', 'Imperium Süpürge', 'Gurme Şef', 'Buharlı Ütü', 'Çay Makinesi'],
        'Bosch': ['Unlimited 7 / 8 Süpürge', 'Serie 4 / 6 / 8', 'Tassimo', 'Blender Seti'],
        'Siemens': ['EQ.6 Plus', 'EQ.300', 'iQ300 / iQ500'],
        'Tefal': ['Easy Fry Airfryer', 'X-Force Flex Süpürge', 'Ultimate Pure Ütü', 'Ingenio', 'Actifry'],
        'Karaca': ['Hatır Hüp / Plus', 'Cookplus', 'Çaysever', 'Mutfak Şefi', 'Süpürge'],
        'Fakir': ['Kaave', 'Veyron', 'Robert Robot Süpürge', 'Buharlı Ütü'],
        'Xiaomi': ['Robot Vacuum S10+ / S20+', 'Robot Vacuum X10+ / X20+', 'Smart Air Fryer', 'G10 Plus Süpürge', 'Air Purifier'],
        'Roborock': ['S8 Pro Ultra', 'S8', 'Q Revo', 'Q7 Max', 'S7 MaxV', 'Dyad Pro'],
        'Delonghi': ['Magnifica S', 'Magnifica Evo', 'Dedica', 'Dinamica', 'Eletta'],
        'Nespresso': ['Essenza Mini', 'Pixie', 'CitiZ', 'Lattissima One', 'Vertuo Pop'],
        'Korkmaz': ['Kahvekolik', 'Çaytema', 'Tostkolik', 'Blender Seti'],
        'Vestel': ['Sade Türk Kahvesi', 'Lightfry', 'Şarjlı Süpürge', 'Çay Makinesi']
    };

    const MODELLER_MUZIK = {
        'Fender': ['Stratocaster', 'Telecaster', 'Jazz Bass', 'Precision Bass', 'CD-60S Akustik'],
        'Squier': ['Affinity Stratocaster', 'Affinity Telecaster', 'Sonic Stratocaster', 'Classic Vibe'],
        'Gibson': ['Les Paul Standard', 'Les Paul Studio', 'SG Standard', 'ES-335'],
        'Epiphone': ['Les Paul Standard', 'Les Paul Special', 'SG', 'Casino', 'DR-100'],
        'Yamaha': ['C40 Klasik', 'C70 Klasik', 'F310 Akustik', 'Pacifica 112V', 'P-45 / P-145 Piyano', 'PSR-E373 Klavye', 'HS5 / HS8 Monitör'],
        'Ibanez': ['GRG170DX', 'RG350DXZ', 'RG421', 'GSR200 Bas', 'AW54 Akustik'],
        'Cort': ['X100', 'G110', 'CR200', 'AD810 Akustik', 'Action Bas'],
        'Roland': ['FP-10', 'FP-30X', 'TD-07 / TD-17 Davul', 'Cube Amfi'],
        'Casio': ['CDP-S110', 'PX-S1100', 'CT-S300', 'CT-X700'],
        'Marshall': ['MG15G', 'MG30GFX', 'DSL40CR', 'Code 25 / 50'],
        'Focusrite': ['Scarlett Solo', 'Scarlett 2i2', 'Scarlett 4i4']
    };

    // --- KATEGORİ ŞEMASI ---

    const TRAKAS_KATEGORILER = {
        'Elektronik': {
            'Cep Telefonu': [
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: Object.keys(MODELLER_TELEFON)
                },
                {
                    key: 'Model', label: 'Model', type: 'select', required: true, allowOther: true,
                    dependsOn: 'Marka', modelsByBrand: MODELLER_TELEFON, placeholder: 'Model adını yazın...'
                },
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
                    options: ['Laptop / Dizüstü', 'Masaüstü PC', 'Tablet', 'Monitör', 'All-in-One PC']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: Object.keys(MODELLER_BILGISAYAR)
                },
                {
                    key: 'Model', label: 'Model / Seri', type: 'select', required: true, allowOther: true,
                    dependsOn: 'Marka', modelsByBrand: MODELLER_BILGISAYAR, placeholder: 'Model / teknik özellik yazın...'
                },
                { key: 'RAM / Depolama', label: 'RAM / Depolama', type: 'text', required: false, placeholder: 'Örn: 16 GB RAM / 512 GB SSD', maxlength: 50 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'PC Bileşenleri & Ekipman': [
                {
                    key: 'Tür', label: 'Parça / Ekipman Türü', type: 'select', required: true,
                    options: ['Ekran Kartı (GPU)', 'İşlemci (CPU)', 'RAM / SSD', 'Anakart', 'Klavye / Mouse', 'Kasa / Güç Kaynağı (PSU)', 'Sıvı / Hava Soğutma', 'Diğer Bileşen']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: Object.keys(MODELLER_PC_BILESEN)
                },
                {
                    key: 'Model', label: 'Model', type: 'select', required: false, allowOther: true,
                    dependsOn: 'Marka', modelsByBrand: MODELLER_PC_BILESEN, placeholder: 'Model adını yazın...'
                },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'Oyun Konsolu & Ekipman': [
                {
                    key: 'Marka', label: 'Marka / Platform', type: 'select', required: true, allowOther: true,
                    options: Object.keys(MODELLER_KONSOL)
                },
                {
                    key: 'Model', label: 'Model / Sürüm', type: 'select', required: true, allowOther: true,
                    dependsOn: 'Marka', modelsByBrand: MODELLER_KONSOL, placeholder: 'Model / sürüm yazın...'
                },
                { key: 'İçerik', label: 'Kutu / Aksesuar', type: 'text', required: false, placeholder: 'Örn: 2 Kol + 3 Oyun', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'Kulaklık & Ses': [
                {
                    key: 'Tür', label: 'Ürün Türü', type: 'select', required: true,
                    options: ['Kulak İçi (TWS)', 'Kulak Üstü', 'Oyuncu Kulaklığı', 'Bluetooth Hoparlör', 'Mikrofon / Ses Kartı', 'Soundbar / Ses Sistemi']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: Object.keys(MODELLER_KULAKLIK)
                },
                {
                    key: 'Model', label: 'Model', type: 'select', required: true, allowOther: true,
                    dependsOn: 'Marka', modelsByBrand: MODELLER_KULAKLIK, placeholder: 'Model adını yazın...'
                },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'Akıllı Saat & Bileklik': [
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: Object.keys(MODELLER_SAAT)
                },
                {
                    key: 'Model', label: 'Model', type: 'select', required: true, allowOther: true,
                    dependsOn: 'Marka', modelsByBrand: MODELLER_SAAT, placeholder: 'Model / kasa boyutunu yazın...'
                },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'Kamera & TV': [
                {
                    key: 'Tür', label: 'Ürün Türü', type: 'select', required: true,
                    options: ['Fotoğraf Makinesi / Lens', 'Aksiyon Kamerası / Drone', 'Televizyon', 'Projeksiyon', 'Gimbal / Tripod']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: Object.keys(MODELLER_KAMERA_TV)
                },
                {
                    key: 'Model', label: 'Model', type: 'select', required: true, allowOther: true,
                    dependsOn: 'Marka', modelsByBrand: MODELLER_KAMERA_TV, placeholder: 'Model adını yazın...'
                },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'Akıllı Ev & Ağ Ürünleri': [
                {
                    key: 'Tür', label: 'Ürün Türü', type: 'select', required: true,
                    options: ['Modem / Router / Mesh', 'Güvenlik Kamerası', 'Akıllı Ampul / Aydınlatma', 'Akıllı Priz / Sensör', 'Powerbank / Şarj İstasyonu', 'Diğer']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: false, allowOther: true,
                    options: ['TP-Link', 'Keenetic', 'Asus', 'Xiaomi', 'Philips Hue', 'Anker', 'Baseus', 'Ugreen', 'Apple', 'Tuya']
                },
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
                    options: Object.keys(MODELLER_OTOMOBIL)
                },
                {
                    key: 'Model', label: 'Model / Seri', type: 'select', required: true, allowOther: true,
                    dependsOn: 'Marka', modelsByBrand: MODELLER_OTOMOBIL, placeholder: 'Model / seri yazın...'
                },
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
                    options: Object.keys(MODELLER_MOTOSIKLET)
                },
                {
                    key: 'Model', label: 'Model', type: 'select', required: true, allowOther: true,
                    dependsOn: 'Marka', modelsByBrand: MODELLER_MOTOSIKLET, placeholder: 'Model adını yazın...'
                },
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
                    options: Object.keys(MODELLER_BISIKLET)
                },
                {
                    key: 'Model', label: 'Model / Jant', type: 'select', required: false, allowOther: true,
                    dependsOn: 'Marka', modelsByBrand: MODELLER_BISIKLET, placeholder: 'Model veya jant yazın...'
                },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'ATV / UTV & Karavan': [
                {
                    key: 'Tür', label: 'Araç Türü', type: 'select', required: true,
                    options: ['ATV / UTV', 'Çekme Karavan', 'Motokaravan', 'Tekne / Şişme Bot', 'Diğer']
                },
                { key: 'Marka', label: 'Marka', type: 'text', required: false, placeholder: 'Örn: CFMoto, Polaris, Pino...', maxlength: 50 },
                { key: 'Yıl', label: 'Model Yılı', type: 'number', required: false, min: 1980, max: 2027, placeholder: 'Örn: 2022' },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Yedek Parça & Aksesuar': [
                {
                    key: 'Tür', label: 'Parça Türü', type: 'select', required: true,
                    options: ['Oto Ses / Multimedya', 'Jant / Lastik', 'Motosiklet Kask & Ekipman', 'İç / Dış Aksesuar', 'Mekanik / Kaporta', 'Araç İçi Kamera / Takip']
                },
                { key: 'Uyumluluk', label: 'Uyumlu Marka / Model', type: 'text', required: false, placeholder: 'Örn: Universal / Golf 7 / L Beden', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ]
        },

        'Giyim & Aksesuar': {
            'Ayakkabı': [
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: Object.keys(MODELLER_AYAKKABI)
                },
                {
                    key: 'Model', label: 'Model', type: 'select', required: false, allowOther: true,
                    dependsOn: 'Marka', modelsByBrand: MODELLER_AYAKKABI, placeholder: 'Model adını yazın...'
                },
                { key: 'Numara', label: 'Numara', type: 'select', required: true, allowOther: true, options: AYAKKABI_NO },
                { key: 'Cinsiyet', label: 'Cinsiyet', type: 'select', required: true, options: CINSIYET },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GIYIM }
            ],
            'Üst Giyim': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Tişört', 'Sweatshirt / Hoodie', 'Gömlek', 'Kazak / Triko', 'Forma', 'Bluz / Crop']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Nike', 'Adidas', 'Zara', 'Bershka', 'Pull&Bear', 'H&M', 'Mavi', 'LC Waikiki', 'Koton', 'DeFacto', 'Lacoste', 'Tommy Hilfiger', 'Ralph Lauren', 'Calvin Klein', 'Levi\'s', 'Mango', 'Stradivarius', 'Massimo Dutti', 'The North Face', 'Columbia', 'Carhartt', 'Fred Perry']
                },
                { key: 'Beden', label: 'Beden', type: 'select', required: true, options: BEDEN_UST },
                { key: 'Cinsiyet', label: 'Cinsiyet', type: 'select', required: true, options: CINSIYET },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GIYIM }
            ],
            'Dış Giyim': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Mont / Şişme Mont', 'Ceket / Deri Ceket', 'Kaban / Trençkot', 'Yağmurluk', 'Yelek', 'Takım Elbise / Blazer']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['The North Face', 'Columbia', 'Nike', 'Adidas', 'Zara', 'Bershka', 'Pull&Bear', 'Mavi', 'Jack & Jones', 'Tommy Hilfiger', 'Mango', 'Massimo Dutti', 'Carhartt', 'Helly Hansen', 'Barbour']
                },
                { key: 'Beden', label: 'Beden', type: 'select', required: true, options: BEDEN_UST },
                { key: 'Cinsiyet', label: 'Cinsiyet', type: 'select', required: true, options: CINSIYET },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GIYIM }
            ],
            'Alt Giyim': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Kot Pantolon', 'Kargo / Kumaş Pantolon', 'Eşofman Altı', 'Şort', 'Etek', 'Elbise']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Levi\'s', 'Mavi', 'Zara', 'Bershka', 'Pull&Bear', 'Nike', 'Adidas', 'H&M', 'Koton', 'Jack & Jones', 'Carhartt', 'Mango', 'Stradivarius']
                },
                { key: 'Beden', label: 'Beden', type: 'select', required: true, allowOther: true, options: BEDEN_ALT },
                { key: 'Cinsiyet', label: 'Cinsiyet', type: 'select', required: true, options: CINSIYET },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GIYIM }
            ],
            'Saat & Takı': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Kol Saati', 'Güneş Gözlüğü', 'Bileklik', 'Kolye', 'Yüzük', 'Cüzdan / Kemer / Şapka', 'Diğer Aksesuar']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Casio', 'G-Shock', 'Seiko', 'Orient', 'Tissot', 'Citizen', 'Fossil', 'Diesel', 'Tommy Hilfiger', 'Emporio Armani', 'Guess', 'Swatch', 'Ray-Ban', 'Oakley', 'Prada', 'Pandora', 'Swarovski']
                },
                { key: 'Cinsiyet', label: 'Cinsiyet', type: 'select', required: true, options: CINSIYET },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GIYIM }
            ],
            'Çanta': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Sırt Çantası', 'Omuz / Postacı Çantası', 'Bel Çantası', 'Laptop Çantası', 'El Çantası', 'Valiz / Seyahat Çantası']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Nike', 'Adidas', 'Eastpak', 'Herschel', 'The North Face', 'Zara', 'Mango', 'Guess', 'Vakko', 'Calvin Klein', 'Tommy Hilfiger', 'Michael Kors', 'Samsonite', 'Fjallraven']
                },
                { key: 'Cinsiyet', label: 'Cinsiyet', type: 'select', required: false, options: CINSIYET },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GIYIM }
            ],
            'Parfüm & Kişisel Bakım': [
                {
                    key: 'Tür', label: 'Ürün Türü', type: 'select', required: true,
                    options: ['Parfüm (EDP / EDT)', 'Saç Şekillendirici / Kurutma', 'Tıraş Makinesi', 'Cilt / Bakım Cihazı', 'Diğer']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Dior', 'Chanel', 'Yves Saint Laurent', 'Tom Ford', 'Giorgio Armani', 'Versace', 'Paco Rabanne', 'Jean Paul Gaultier', 'Creed', 'Nishane', 'Zara', 'Dyson', 'Philips', 'Braun']
                },
                { key: 'Doluluk / Boyut', label: 'Doluluk / Boyut', type: 'text', required: false, placeholder: 'Örn: 100 ml, %90 dolu, Kutulu', maxlength: 50 },
                { key: 'Cinsiyet', label: 'Cinsiyet', type: 'select', required: false, options: CINSIYET },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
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
                    options: Object.keys(MODELLER_EV_ALETLERI)
                },
                {
                    key: 'Model', label: 'Model', type: 'select', required: false, allowOther: true,
                    dependsOn: 'Marka', modelsByBrand: MODELLER_EV_ALETLERI, placeholder: 'Model adını yazın...'
                },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'Mobilya & Dekorasyon': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Çalışma Masası / Sandalye', 'Koltuk / Berjer / Sehpa', 'Aydınlatma / Lamba', 'Kitaplık / Raf / Dolap', 'Halı / Kilim', 'Dekoratif Obje', 'Diğer']
                },
                { key: 'Marka', label: 'Marka / Malzeme', type: 'text', required: false, placeholder: 'Örn: IKEA, Masif Ahşap...', maxlength: 50 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Beyaz Eşya & İklimlendirme': [
                {
                    key: 'Tür', label: 'Ürün Türü', type: 'select', required: true,
                    options: ['Buzdolabı / Mini Buzdolabı', 'Çamaşır / Kurutma Makinesi', 'Bulaşık Makinesi', 'Fırın / Mikrodalga', 'Klima / Vantilatör', 'Isıtıcı / Hava Temizleyici']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: true, allowOther: true,
                    options: ['Arçelik', 'Beko', 'Bosch', 'Siemens', 'Vestel', 'Profilo', 'Samsung', 'LG', 'Dyson', 'Xiaomi', 'Daikin', 'Mitsubishi']
                },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_ELEKTRONIK }
            ],
            'Mutfak & Sofra': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Termos / Matara', 'Tencere / Tava', 'Yemek / Kahve Takımı', 'Bıçak / Sunum Seti', 'Diğer']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: false, allowOther: true,
                    options: ['Stanley', 'Thermos', 'Karaca', 'Korkmaz', 'Tefal', 'Paşabahçe', 'Zwilling', 'IKEA', 'Emsan', 'Schafer']
                },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Yapı, Bahçe & El Aletleri': [
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: false, allowOther: true,
                    options: ['Bosch', 'Makita', 'DeWalt', 'Milwaukee', 'Black+Decker', 'Einhell', 'Stanley', 'İzeltaş', 'Karcher']
                },
                { key: 'Tür', label: 'Ürün Türü', type: 'text', required: true, placeholder: 'Örn: Akülü Matkap, Lokma Takımı', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Anne & Bebek': [
                {
                    key: 'Tür', label: 'Ürün Türü', type: 'select', required: true,
                    options: ['Bebek Arabası / Puset', 'Oto Koltuğu', 'Beşik / Park Yatak', 'Mama Sandalyesi', 'Kanguru / Ana Kucağı', 'Oyuncak / Diğer']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: false, allowOther: true,
                    options: ['Cybex', 'Joie', 'Chicco', 'Kraft', 'Maxi-Cosi', 'Prego', 'BabyBjörn', 'Philips Avent', 'IKEA']
                },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Evcil Hayvan Ürünleri': [
                {
                    key: 'Tür', label: 'Ürün Türü', type: 'select', required: true,
                    options: ['Taşıma Çantası / Kafesi', 'Otomatik Mama / Su Kabı', 'Akvaryum & Ekipman', 'Kedi Ağacı / Yatak', 'Kuş Kafesi', 'Diğer']
                },
                { key: 'Marka', label: 'Marka', type: 'text', required: false, placeholder: 'Örn: Petkit, Xiaomi, Ferplast...', maxlength: 50 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ]
        },

        'Eğlence & Hobi': {
            'Müzik Aletleri': [
                {
                    key: 'Tür', label: 'Enstrüman / Ekipman', type: 'select', required: true,
                    options: ['Gitar / Bas Gitar', 'Bağlama / Ud / Kemençe', 'Klavye / Piyano', 'Davul / Perküsyon', 'Amfi / Pedal / Stüdyo', 'DJ Controller', 'Diğer']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: false, allowOther: true,
                    options: Object.keys(MODELLER_MUZIK)
                },
                {
                    key: 'Model', label: 'Model', type: 'select', required: false, allowOther: true,
                    dependsOn: 'Marka', modelsByBrand: MODELLER_MUZIK, placeholder: 'Model adını yazın...'
                },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Oyun & Dijital Ekipman': [
                {
                    key: 'Tür', label: 'Ürün Türü', type: 'select', required: true,
                    options: ['PS5 / PS4 Kutulu Oyun', 'Nintendo Switch Oyunu', 'Xbox Kutulu Oyun', 'Yayıncı / Capture Card / Işık', 'Simülasyon / Kokpit', 'Diğer']
                },
                { key: 'Platform / Marka', label: 'Platform / Marka', type: 'text', required: false, placeholder: 'Örn: PlayStation 5, Elgato, Switch...', maxlength: 50 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Spor & Outdoor': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Kamp & Çadır', 'Fitness / Ağırlık / Dambıl', 'Raket Sporları (Tenis/Padel)', 'Futbol / Basketbol', 'Balıkçılık / Olta', 'Kayak / Snowboard', 'Dalış / Su Sporları', 'Diğer']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: false, allowOther: true,
                    options: ['Decathlon / Quechua', 'The North Face', 'Salomon', 'Wilson', 'Babolat', 'Head', 'Nike', 'Adidas', 'Under Armour', 'Shimano', 'Daiwa']
                },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Kitap, Plak & Koleksiyon': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Kitap Seti / Roman', 'Çizgi Roman / Manga', 'Plak / Pikap / CD', 'Koleksiyon / Antika', 'Kart / Figür / Diecast (Hot Wheels vb.)']
                },
                { key: 'Detay', label: 'Yazar / Seri / Sanatçı', type: 'text', required: false, placeholder: 'Örn: Yüzüklerin Efendisi Seti', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Kutu Oyunu & Hobi': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['Kutu Oyunu', 'Lego / Maket', 'Puzzle', 'RC Araç / Model Uçak', 'Airsoft / Paintball Ekipmanı', 'Diğer']
                },
                { key: 'Marka', label: 'Marka / Oyun Adı', type: 'text', required: false, placeholder: 'Örn: Catan, Lego Technic...', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Sanat, 3D Yazıcı & El İşi': [
                {
                    key: 'Tür', label: 'Tür', type: 'select', required: true,
                    options: ['3D Yazıcı / Filament', 'Grafik Tablet', 'Dikiş / Nakış Makinesi', 'Resim / Boya / Şövale', 'Teleskop / Dürbün', 'Diğer']
                },
                {
                    key: 'Marka', label: 'Marka', type: 'select', required: false, allowOther: true,
                    options: ['Bambu Lab', 'Creality', 'Anycubic', 'Elegoo', 'Wacom', 'XP-Pen', 'Huion', 'Singer', 'Pfaff', 'Celestron']
                },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ]
        },

        'Diğer': {
            'Ofis & Kırtasiye': [
                {
                    key: 'Tür', label: 'Ürün Türü', type: 'select', required: true,
                    options: ['Yazıcı / Tarayıcı', 'Bilimsel Hesap Makinesi', 'Teknik Çizim / Mühendislik', 'Ofis Aksesuarı', 'Diğer']
                },
                { key: 'Marka', label: 'Marka', type: 'text', required: false, placeholder: 'Örn: HP, Epson, Casio, Rotring...', maxlength: 50 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ],
            'Genel': [
                { key: 'Marka / Tür', label: 'Marka veya Ürün Türü', type: 'text', required: false, placeholder: 'İsteğe bağlı', maxlength: 60 },
                { key: 'Durum', label: 'Durum', type: 'select', required: true, options: DURUM_GENEL }
            ]
        }
    };

    // Aktif çizilen formların kategori bağlamı (Marka -> Model bağımlılığı için)
    const _formBaglam = {};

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

        if (!seciliAltKat && altlar.length === 1) {
            selectEl.value = altlar[0];
        }
    }

    // Bağımlı Model select'ini üstteki Marka seçimine göre doldurur
    function _bagimliSelectDoldur(selectEl, digerInput, alan, ustDeger, mevcutDeger) {
        if (!selectEl) return;
        const mevcut = mevcutDeger ? String(mevcutDeger).trim() : '';

        if (!ustDeger) {
            selectEl.disabled = true;
            selectEl.innerHTML = '<option value="" disabled selected>Önce ' + guvenliMetin((alan.dependsOn || 'marka').toLocaleLowerCase('tr-TR')) + ' seçin</option>';
            if (digerInput) {
                digerInput.classList.add('hidden');
                digerInput.required = false;
                digerInput.value = '';
            }
            return;
        }

        const modeller = (ustDeger !== '__DIGER__' && alan.modelsByBrand && Array.isArray(alan.modelsByBrand[ustDeger]))
            ? alan.modelsByBrand[ustDeger]
            : [];

        selectEl.disabled = false;

        if (modeller.length === 0) {
            let html = '';
            if (!alan.required) {
                html += '<option value="" ' + (!mevcut && ustDeger !== '__DIGER__' ? 'selected' : '') + '>Belirtmek istemiyorum</option>';
            }
            html += '<option value="__DIGER__" selected>Diğer (Elle Yaz)</option>';
            selectEl.innerHTML = html;

            if (digerInput) {
                digerInput.classList.remove('hidden');
                digerInput.value = mevcut;
                digerInput.required = Boolean(alan.required);
            }
            return;
        }

        const listedeVarMi = mevcut !== '' && modeller.indexOf(mevcut) !== -1;
        const digerSeciliMi = mevcut !== '' && !listedeVarMi;

        const bosEtiket = alan.required ? 'Model Seçin' : 'Seçiniz (İsteğe bağlı)';
        let html = '<option value="" ' + (!mevcut ? 'selected' : '') + '>' + guvenliMetin(bosEtiket) + '</option>';

        modeller.forEach(function (m) {
            const sel = (mevcut === m) ? 'selected' : '';
            html += '<option value="' + guvenliMetin(m) + '" ' + sel + '>' + guvenliMetin(m) + '</option>';
        });

        html += '<option value="__DIGER__" ' + (digerSeciliMi ? 'selected' : '') + '>Diğer (Elle Yaz)</option>';
        selectEl.innerHTML = html;

        if (digerInput) {
            if (digerSeciliMi) {
                digerInput.classList.remove('hidden');
                digerInput.value = mevcut;
                digerInput.required = Boolean(alan.required);
            } else {
                digerInput.classList.add('hidden');
                digerInput.value = '';
                digerInput.required = false;
            }
        }
    }

    // Seçilen alt kategoriye göre dinamik özellik formunu çizer
    function formuCiz(containerId, anaKat, altKat, mevcutOzellikler) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const alanlar = alanlariGetir(anaKat, altKat);
        const mevcut = parseOzellikler(mevcutOzellikler);
        _formBaglam[containerId] = { anaKat: anaKat, altKat: altKat };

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

            if (alan.type === 'select' && alan.dependsOn) {
                html += `<div class="relative">`;
                html += `<select id="${inputId}" data-ozellik-idx="${idx}" data-ozellik-key="${guvenliMetin(alan.key)}" data-ozellik-label="${guvenliMetin(alan.label)}" data-ozellik-req="${alan.required ? '1' : '0'}" data-depends-on="${guvenliMetin(alan.dependsOn)}" data-diger-hedef="${digerId}" ${alan.required ? 'required' : ''} disabled onchange="TrakasKategori._selectDegisti(this, '${guvenliMetin(containerId)}')" class="w-full bg-white border border-slate-300 px-3.5 py-3 min-h-[46px] rounded outline-none focus:border-[#0f172a] text-base md:text-sm font-semibold text-slate-900 appearance-none cursor-pointer pr-10 transition-colors disabled:bg-slate-100 disabled:text-slate-500 disabled:opacity-75 disabled:cursor-not-allowed">`;
                html += `<option value="" disabled selected>Önce ${guvenliMetin(alan.dependsOn.toLocaleLowerCase('tr-TR'))} seçin</option>`;
                html += `</select>`;
                html += `<div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500"><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M19 9l-7 7-7-7"></path></svg></div>`;
                html += `</div>`;
                html += `<input type="text" id="${digerId}" value="" maxlength="60" placeholder="${guvenliMetin(alan.placeholder || (alan.label + ' yazın...'))}" class="hidden mt-2 w-full bg-white border border-[#0f172a] px-3.5 py-2.5 min-h-[44px] rounded outline-none text-base md:text-sm font-semibold text-slate-900 placeholder-slate-400">`;
            } else if (alan.type === 'select') {
                const seceneklerdeVarMi = mevcutDeger !== '' && alan.options.indexOf(mevcutDeger) !== -1;
                const digerSeciliMi = Boolean(alan.allowOther && mevcutDeger !== '' && !seceneklerdeVarMi);

                html += `<div class="relative">`;
                html += `<select id="${inputId}" data-ozellik-idx="${idx}" data-ozellik-key="${guvenliMetin(alan.key)}" data-ozellik-label="${guvenliMetin(alan.label)}" data-ozellik-req="${alan.required ? '1' : '0'}" data-diger-hedef="${digerId}" ${alan.required ? 'required' : ''} onchange="TrakasKategori._selectDegisti(this, '${guvenliMetin(containerId)}')" class="w-full bg-white border border-slate-300 px-3.5 py-3 min-h-[46px] rounded outline-none focus:border-[#0f172a] text-base md:text-sm font-semibold text-slate-900 appearance-none cursor-pointer pr-10 transition-colors">`;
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
                    html += `<input type="text" id="${digerId}" value="${digerSeciliMi ? guvenliMetin(mevcutDeger) : ''}" maxlength="50" placeholder="${guvenliMetin(alan.label)} yazın..." ${digerSeciliMi && alan.required ? 'required' : ''} class="${digerSeciliMi ? '' : 'hidden'} mt-2 w-full bg-white border border-[#0f172a] px-3.5 py-2.5 min-h-[44px] rounded outline-none text-base md:text-sm font-semibold text-slate-900 placeholder-slate-400">`;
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

        alanlar.forEach(function (alan, idx) {
            if (!alan.dependsOn) return;
            const depSelect = document.getElementById('ozellik_' + idx);
            const depDiger = document.getElementById('ozellik_diger_' + idx);
            const tumAlanlar = container.querySelectorAll('[data-ozellik-key]');
            let ustDeger = '';
            for (let i = 0; i < tumAlanlar.length; i++) {
                if (tumAlanlar[i].getAttribute('data-ozellik-key') === alan.dependsOn) {
                    ustDeger = tumAlanlar[i].value || '';
                    break;
                }
            }
            const mevcutModel = mevcut[alan.key] !== undefined && mevcut[alan.key] !== null ? String(mevcut[alan.key]) : '';
            _bagimliSelectDoldur(depSelect, depDiger, alan, ustDeger, mevcutModel);
        });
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

    function _selectDegisti(selectEl, containerId) {
        _digerKontrol(selectEl);

        const container = document.getElementById(containerId);
        const baglam = _formBaglam[containerId];
        if (!container || !baglam) return;

        const kaynakKey = selectEl.getAttribute('data-ozellik-key');
        const alanlar = alanlariGetir(baglam.anaKat, baglam.altKat);

        alanlar.forEach(function (alan, idx) {
            if (alan.dependsOn === kaynakKey) {
                const depSelect = document.getElementById('ozellik_' + idx);
                const depDiger = document.getElementById('ozellik_diger_' + idx);
                _bagimliSelectDoldur(depSelect, depDiger, alan, selectEl.value, '');
            }
        });
    }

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
                    return { ok: false, hata: 'Lütfen "' + label + '" bilgisini seçin.' };
                }
                continue;
            }

            sonuc[key] = deger;
        }

        return { ok: true, ozellikler: sonuc };
    }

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

    function detayTablosuHtml(ilan) {
        if (!ilan) return '';
        const oz = parseOzellikler(ilan.ozellikler);
        const anahtarlar = Object.keys(oz).filter(function (k) {
            return oz[k] !== null && oz[k] !== undefined && String(oz[k]).trim() !== '';
        });

        if (anahtarlar.length === 0 && !ilan.alt_kategori) return '';

        const satirListesi = [];
        if (ilan.alt_kategori) {
            satirListesi.push({ etiket: 'Alt Kategori', deger: ilan.alt_kategori });
        }
        anahtarlar.forEach(function (k) {
            satirListesi.push({ etiket: k, deger: degerFormatla(k, oz[k]) });
        });

        let satirlar = '';
        satirListesi.forEach(function (item) {
            satirlar += `
                <div class="flex items-center justify-between gap-4 py-2.5 px-4 hover:bg-slate-50/80 transition-colors">
                    <span class="text-xs font-medium text-slate-500 flex-shrink-0">${guvenliMetin(item.etiket)}</span>
                    <span class="text-xs sm:text-[13px] font-semibold text-slate-900 text-right break-words">${guvenliMetin(item.deger)}</span>
                </div>`;
        });

        return `
            <div class="mb-6">
                <h3 class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">Ürün Özellikleri</h3>
                <div class="bg-white rounded-lg border border-slate-200/90 overflow-hidden divide-y divide-slate-100">${satirlar}</div>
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
        _digerKontrol: _digerKontrol,
        _selectDegisti: _selectDegisti
    };
})(window);
