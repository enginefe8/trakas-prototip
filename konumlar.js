/* =========================================================================
   TRAKAS — MERKEZİ KONUM (81 İL) VE TESLİMAT TİPİ MOTORU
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

    // İlçe yazımını temizler (örn: "  nilüfer  " -> "Nilüfer")
    function ilceTemizle(str) {
        if (!str) return '';
        return String(str)
            .trim()
            .replace(/\s+/g, ' ')
            .split(' ')
            .map(function (kelime) {
                if (!kelime) return '';
                return kelime.charAt(0).toLocaleUpperCase('tr-TR') + kelime.slice(1).toLocaleLowerCase('tr-TR');
            })
            .join(' ');
    }

    // Şehir dropdown'unu doldurur (formlarda bosDisabled=true, filtrede false)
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

    // Teslimat tipi dropdown'unu doldurur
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

    // Kart ve detay sayfası için okunaklı konum metni ("Bursa / Nilüfer" veya "Bursa")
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

    // Arama kutusunun il/ilçe aramasını da desteklemesi için
    function aramaMetni(ilan) {
        if (!ilan) return '';
        return [ilan.sehir || '', ilan.ilce || '', ilan.teslimat_tipi || ''].join(' ');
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
        aramaMetni: aramaMetni
    };
})(window);
