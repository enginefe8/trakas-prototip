/* =========================================================================
   TRAKAS — MERKEZİ KONUM (81 İL), TESLİMAT TİPİ VE GPS DOĞRULAMA MOTORU
   Tüm sayfalar (ilan-ver, ilan-duzenle, detay, index) bu dosyayı kullanır.
   ========================================================================= */

(function (window) {
    'use strict';

    const SEHIRLER = [
        'Adana', 'Adıyaman', 'Afyonkarahisar', 'Ağrı', 'Aksaray', 'Amasya', 'Ankara', 'Antalya', 'Ardahan', 'Artvin',
        'Aydın', 'Balıkesir', 'Bartın', 'Batman', 'Bayburt', 'Bilecik', 'Bingöl', 'Bitlis', 'Bolu', 'Burdur',
        'Bursa', 'Çanakkale', 'Çankırı', 'Çorum', 'Denizli', 'Diyarbakır', 'Düzce', 'Edirne', 'Elazığ', 'Erzincan',
        'Erzurum', 'Eskişehir', 'Gaziantep', 'Giresun', 'Gümüşhane', 'Hakkari', 'Hatay', 'Iğdır', 'Isparta', 'İstanbul',
        'İzmir', 'Kahramanmaraş', 'Karabük', 'Karaman', 'Kars', 'Kastamonu', 'Kayseri', 'Kırıkkale', 'Kırklareli', 'Kırşehir',
        'Kilis', 'Kocaeli', 'Konya', 'Kütahya', 'Malatya', 'Manisa', 'Mardin', 'Mersin', 'Muğla', 'Muş',
        'Nevşehir', 'Niğde', 'Ordu', 'Osmaniye', 'Rize', 'Sakarya', 'Samsun', 'Siirt', 'Sinop', 'Sivas',
        'Şanlıurfa', 'Şırnak', 'Tekirdağ', 'Tokat', 'Trabzon', 'Tunceli', 'Uşak', 'Van', 'Yalova', 'Yozgat',
        'Zonguldak'
    ];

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
            .replace(/\b(İlçesi|Ilcesi|Belediyesi|District|Merkez)\b/gi, '')
            .trim()
            .replace(/\s+/g, ' ')
            .split(' ')
            .map(function (kelime) {
                if (!kelime) return '';
                return kelime.charAt(0).toLocaleUpperCase('tr-TR') + kelime.slice(1).toLocaleLowerCase('tr-TR');
            })
            .join(' ');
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

    // iOS Safari, Android Chrome ve PC uyumlu konum doğrulama (koordinat veritabanına yazılmaz)
    function konumuDogrula() {
        return new Promise(function (resolve, reject) {
            if (!window.isSecureContext) {
                reject(new Error('Konum doğrulaması yalnızca güvenli (HTTPS) bağlantıda çalışır.'));
                return;
            }
            if (!navigator.geolocation) {
                reject(new Error('Tarayıcınız konum doğrulamasını desteklemiyor. İl ve ilçeyi elle seçebilirsiniz.'));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                async function (pos) {
                    const lat = pos.coords.latitude;
                    const lon = pos.coords.longitude;
                    let sehir = '';
                    let ilce = '';

                    // 1. Birincil kaynak: BigDataCloud (tarayıcı dostu, CORS açık, hızlı)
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

                            const ilceAdaylari = [
                                level6 && level6.name,
                                data.locality,
                                data.city
                            ];
                            for (let i = 0; i < ilceAdaylari.length; i++) {
                                const temizIlce = ilceTemizle(ilceAdaylari[i] || '');
                                if (temizIlce && turkceTemizle(temizIlce) !== turkceTemizle(sehir) && turkceTemizle(temizIlce) !== 'turkiye') {
                                    ilce = temizIlce;
                                    break;
                                }
                            }
                        }
                    } catch (e) { /* Yedek kaynağa geç */ }

                    // 2. Yedek kaynak: OpenStreetMap Nominatim
                    if (!sehir) {
                        try {
                            const res2 = await fetch(
                                'https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=' +
                                encodeURIComponent(lat) + '&lon=' + encodeURIComponent(lon) + '&accept-language=tr'
                            );
                            if (res2.ok) {
                                const data2 = await res2.json();
                                const addr = data2.address || {};
                                sehir = sehirEslestir([addr.province, addr.state, addr.city]);
                                const ilceAday = addr.town || addr.county || addr.city_district || addr.suburb || '';
                                const temizIlce = ilceTemizle(ilceAday);
                                if (temizIlce && turkceTemizle(temizIlce) !== turkceTemizle(sehir)) {
                                    ilce = temizIlce;
                                }
                            }
                        } catch (e2) { /* Hata aşağıda yakalanır */ }
                    }

                    if (!sehir) {
                        reject(new Error('Konum Türkiye illeriyle eşleştirilemedi. İl ve ilçeyi elle seçebilirsiniz.'));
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
                        reject(new Error('Konum izni reddedildi. Tarayıcı/telefon ayarlarından izin verip tekrar deneyebilir veya il/ilçeyi elle seçebilirsiniz.'));
                    } else if (err.code === 2) {
                        reject(new Error('Cihaz şu an konum belirleyemedi (masaüstü bilgisayarlarda normaldir). İl ve ilçeyi elle seçerek devam edebilirsiniz.'));
                    } else if (err.code === 3) {
                        reject(new Error('Konum alınırken süre doldu. Tekrar deneyebilir veya il/ilçeyi elle seçebilirsiniz.'));
                    } else {
                        reject(new Error('Konum doğrulanamadı. İl ve ilçeyi elle seçerek devam edebilirsiniz.'));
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
        TESLIMAT_TIPLERI: TESLIMAT_TIPLERI,
        ilceTemizle: ilceTemizle,
        sehirSelectDoldur: sehirSelectDoldur,
        teslimatSelectDoldur: teslimatSelectDoldur,
        konumMetni: konumMetni,
        teslimatBilgi: teslimatBilgi,
        teslimatKisa: teslimatKisa,
        aramaMetni: aramaMetni,
        konumuDogrula: konumuDogrula
    };
})(window);
