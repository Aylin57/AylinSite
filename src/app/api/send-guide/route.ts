import { NextResponse } from 'next/server'

const GUIDE_CONTENT: Record<string, { title: string; body: string }> = {
  'yag-yakimi': {
    title: 'Yağ Yakımı Başlangıç Rehberi',
    body: [
      '1) Haftada 3-4 gün sürdürülebilir antrenman planı oluştur.',
      '2) Günlük protein hedefini sabit tut, işlenmiş gıdayı azalt.',
      '3) Adım sayını kademeli artır (hedef: 8-10 bin).',
      '4) Haftalık ölçüm ve fotoğrafla ilerlemeni takip et.',
      '5) Uyku düzenini minimum 7 saat olacak şekilde optimize et.',
    ].join('\n'),
  },
  sikilasma: {
    title: 'Sıkılaşma Başlangıç Rehberi',
    body: [
      '1) Direnç antrenmanını haftada 3 güne sabitle.',
      '2) Her öğünde kaliteli protein + lif kombinasyonu kullan.',
      '3) Kardiyoyu destekleyici seviyede tut, aşırıya kaçma.',
      '4) Su tüketimini gün içine yay ve düzenli takip et.',
      '5) Haftalık form değerlendirmesiyle planı güncelle.',
    ].join('\n'),
  },
  'kas-kazanimi': {
    title: 'Kas Kazanımı Başlangıç Rehberi',
    body: [
      '1) Progressive overload odaklı antrenman uygula.',
      '2) Kalori ve protein alımını hedefe göre artır.',
      '3) Temel hareketlerde form kalitesini önceliklendir.',
      '4) Dinlenme günlerini aktif toparlanma ile değerlendir.',
      '5) Haftalık performans notlarına göre programı düzenle.',
    ].join('\n'),
  },
  'form-koruma': {
    title: 'Form Koruma Rehberi',
    body: [
      '1) Haftada 3 gün sürdürülebilir antrenman rutini kur.',
      '2) Esnek ama dengeli beslenme sistemi uygula.',
      '3) Uyku, stres ve su tüketimini düzenli takip et.',
      '4) Aylık hedef ve ölçüm kontrolü yap.',
      '5) İhtiyaca göre antrenman yoğunluğunu güncelle.',
    ].join('\n'),
  },
}

function escapeHtml(input: string) {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export async function POST(req: Request) {
  try {
    const { fullName, email, goal, experience } = (await req.json()) as {
      fullName?: string
      email?: string
      goal?: string
      experience?: string
    }

    if (!fullName || !email || !goal || !experience) {
      return NextResponse.json({ error: 'Lutfen tum alanlari doldur.' }, { status: 400 })
    }

    const guide = GUIDE_CONTENT[goal]
    if (!guide) {
      return NextResponse.json({ error: 'Gecerli bir hedef secimi yapilamadi.' }, { status: 400 })
    }

    const apiKey = process.env.RESEND_API_KEY
    const fromEmail = process.env.RESEND_FROM_EMAIL

    if (!apiKey || !fromEmail) {
      return NextResponse.json(
        { error: 'Email servisi henuz aktif degil. Lutfen yoneticiyle iletisime gec.' },
        { status: 500 },
      )
    }

    const payload = {
      from: fromEmail,
      to: email,
      subject: `Aylin Atamer | ${guide.title}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f1f1f;">
          <h2 style="margin-bottom: 8px;">Merhaba ${escapeHtml(fullName)},</h2>
          <p>Hedef ve seviyene gore eslesen rehberin hazir:</p>
          <h3 style="margin: 18px 0 8px;">${escapeHtml(guide.title)}</h3>
          <pre style="white-space: pre-wrap; font-family: Arial, sans-serif;">${escapeHtml(guide.body)}</pre>
          <p style="margin-top: 20px;">Daha kisisel bir yol haritasi icin WhatsApp uzerinden iletisime gecebilirsin.</p>
          <p style="margin-top: 24px;">Sevgiler,<br/>Aylin Atamer Coaching</p>
        </div>
      `,
    }

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    })

    if (!resendResponse.ok) {
      const details = await resendResponse.text()
      return NextResponse.json(
        { error: `Email gonderimi basarisiz oldu: ${details}` },
        { status: 500 },
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Bilinmeyen hata olustu.' },
      { status: 500 },
    )
  }
}
