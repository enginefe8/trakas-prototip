module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Sadece POST isteği kabul edilir.' });
    }

    try {
        const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
        const ad = String(body.ad || '').trim();
        const email = String(body.email || '').trim();
        const konu = String(body.konu || 'Genel İletişim').trim();
        const mesaj = String(body.mesaj || '').trim();
        const botTuzak = String(body.website || '').trim();

        if (botTuzak) {
            return res.status(200).json({ ok: true });
        }

        if (ad.length < 2 || ad.length > 100) {
            return res.status(400).json({ error: 'Lütfen geçerli bir ad soyad girin.' });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 150) {
            return res.status(400).json({ error: 'Lütfen geçerli bir e-posta adresi girin.' });
        }
        if (mesaj.length < 10 || mesaj.length > 3000) {
            return res.status(400).json({ error: 'Mesajınız en az 10, en fazla 3000 karakter olmalıdır.' });
        }

        const apiKey = process.env.RESEND_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ error: 'Sunucu e-posta anahtarı tanımlı değil.' });
        }

        const esc = (s) => s
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');

        const resendRes = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from: 'Trakas İletişim <noreply@trakas.com.tr>',
                to: ['iletisim@trakas.com.tr'],
                reply_to: email,
                subject: `[Trakas İletişim] ${konu.slice(0, 80)} — ${ad}`,
                html: `
                    <div style="font-family:Arial,sans-serif;max-width:560px;color:#0f172a;line-height:1.6;">
                        <h2 style="margin:0 0 12px;color:#0b1120;border-bottom:2px solid #facc15;padding-bottom:8px;">Yeni İletişim Mesajı</h2>
                        <p style="margin:4px 0;"><strong>Gönderen:</strong> ${esc(ad)}</p>
                        <p style="margin:4px 0;"><strong>E-posta:</strong> ${esc(email)}</p>
                        <p style="margin:4px 0;"><strong>Konu:</strong> ${esc(konu.slice(0, 100))}</p>
                        <div style="margin-top:16px;padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;white-space:pre-wrap;">${esc(mesaj)}</div>
                        <p style="margin-top:14px;font-size:12px;color:#64748b;">Bu e-postaya doğrudan <strong>Yanıtla</strong> dediğinizde cevap <strong>${esc(email)}</strong> adresine gider.</p>
                    </div>
                `
            })
        });

        if (!resendRes.ok) {
            const errText = await resendRes.text();
            console.error('Resend hatası:', errText);
            return res.status(502).json({ error: 'E-posta gönderilemedi, lütfen daha sonra tekrar deneyin.' });
        }

        return res.status(200).json({ ok: true });
    } catch (err) {
        console.error('İletişim API hatası:', err);
        return res.status(500).json({ error: 'Beklenmeyen bir sunucu hatası oluştu.' });
    }
};
