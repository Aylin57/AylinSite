'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { WhatsAppButton } from './WhatsAppButton'

const coachingSystemHighlights = [
  '1, 3 ve 6 aylık plan seçenekleri',
  'Ev veya spor salonu için oluşturulmuş antrenman planı',
  '7/24 iletişim ve motivasyon desteği',
  'Tercihe göre supplement rehberliği',
  'Danışana özel planlanan, çeşitlendirilmiş beslenme programı + tarif önerileri',
]

export function Services() {
  useEffect(() => {
    // #region agent log
    fetch('http://127.0.0.1:7534/ingest/66b43eaf-b8bf-4f39-b8c6-118055b04e1e', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'f3f38e' },
      body: JSON.stringify({
        sessionId: 'f3f38e',
        runId: 'white-run3-pre',
        hypothesisId: 'H3_services_mount',
        location: 'Services.tsx:15',
        message: 'Services mounted',
        data: {},
        timestamp: Date.now(),
      }),
    }).catch(() => {})
    // #endregion
  }, [])

  return (
    <section id="hizmetler" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-pink-accent font-semibold uppercase tracking-[0.2em] text-sm mb-4">
            DEĞİŞİME HAZIR MISIN?
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-heading">
            2026 YAZ SEZONU
            <br />
            <span className="text-pink-accent">İÇİN GERİ SAYIM BAŞLADI</span>
          </h2>
        </motion.div>

        <div className="relative max-w-6xl mx-auto isolate md:min-h-[min(640px,88vh)]">
          <div className="relative z-10 grid md:grid-cols-1 gap-6 lg:gap-8 md:items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            id="kocluk"
            className="group relative p-7 md:p-8 rounded-2xl bg-deep-wine/60 backdrop-blur-sm border border-white/10 hover:border-pink-primary/30 transition-all duration-300 hover:shadow-card-hover md:text-center md:max-w-[420px] md:min-h-[560px] md:mx-auto"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-pink-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex h-full flex-col">
              <h3 className="text-xl md:text-2xl font-extrabold mb-5 tracking-heading">1:1 Koçluk Sistemi</h3>
              <div className="flex-1">
                <div className="space-y-3.5">
                  {coachingSystemHighlights.map((text, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 md:flex-col md:items-center md:gap-2 md:text-center"
                    >
                      <svg
                        className="w-5 h-5 mt-0.5 text-pink-accent/90 flex-none md:mt-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M6 10v4" />
                        <path d="M18 10v4" />
                        <path d="M9 9h6" />
                        <path d="M9 15h6" />
                        <path d="M7 12h10" />
                      </svg>
                      <span className="block text-white/82 text-sm md:text-[15px] leading-6 max-w-[34ch] md:max-w-[30ch]">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <WhatsAppButton
                variant="outline"
                size="sm"
                className="mt-7 self-center ring-1 ring-white/30 shadow-[0_0_26px_rgba(255,255,255,0.16)] hover:shadow-[0_0_34px_rgba(255,255,255,0.22)]"
              >
                Hazırım!
              </WhatsAppButton>
            </div>
          </motion.div>

          </div>
        </div>

        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12 }}
          className="mt-2 md:-mt-10 text-3xl sm:text-4xl md:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-center"
        >
          Artık Kadınlar En Feminen Görüntünün Aynı Zamanda En Güçlüsü Olabileceğini Biliyor
          <span className="hidden md:inline-flex align-middle ml-3 text-pink-accent drop-shadow-[0_0_22px_rgba(255,115,197,0.55)]">
            <svg
              className="w-8 h-8"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <filter id="heartGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="1.6" result="blur" />
                  <feColorMatrix
                    in="blur"
                    type="matrix"
                    values="
                      1 0 0 0 0
                      0 0.35 0 0 0
                      0 0 0.9 0 0
                      0 0 0 1 0
                    "
                    result="pinkBlur"
                  />
                  <feMerge>
                    <feMergeNode in="pinkBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <path
                d="M12 21C12 21 4 16 4 10.5C4 7.5 6.5 5.5 9 5.5C10.5 5.5 11.7 6.25 12 7C12.3 6.25 13.5 5.5 15 5.5C17.5 5.5 20 7.5 20 10.5C20 16 12 21 12 21Z"
                fill="rgba(255,115,197,0.18)"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#heartGlow)"
              />
            </svg>
          </span>
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="mt-0 md:mt-16 mx-auto max-w-4xl text-center px-4 sm:px-6"
        >
          <div className="mt-8 md:mt-0 mb-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xl md:text-2xl leading-none">
            {[
              '🍔',
              '💄',
              '🏋️',
              '☕',
              '🍦',
              '🥗',
              '🍕',
              '🥑',
              '🫐',
              '🍳',
              '💧',
              '🩷',
              '🍸',
              '🏝️',
            ].map((emoji, idx) => (
              <span key={`${emoji}-${idx}`} aria-hidden="true">
                {emoji}
              </span>
            ))}
          </div>
          <p className="text-xl md:text-2xl font-bold tracking-heading mb-24">
            Rutinin kusursuz olmak zorunda değil sadece potansiyeline uyan bir ritme ihtiyacın var
          </p>
          <img
            src="/services-asla-ust-3.png"
            alt="Beslenme ve yaşam tarzı görseli"
            className="w-full h-auto max-h-[78vh] mx-auto object-contain mb-24"
          />
          <img
            src="/services-asla-ust-2.png"
            alt="Dönüşüm görseli"
            className="w-full h-auto max-h-[78vh] mx-auto object-contain mb-28"
          />
          <img
            src="/services-asla-ust.png"
            alt="Dönüşüm görseli"
            className="w-full h-auto max-h-[72vh] mx-auto object-contain mb-10"
          />
          <div id="motivasyon" className="scroll-mt-20 md:scroll-mt-24" />
          <p className="text-xl md:text-2xl font-bold tracking-heading">
            Asla unutma ki hayal ettiğin görünümün
            <br />
            çok daha ilerisine ulaşabiliriz
          </p>
          <p className="mt-3 text-base md:text-lg text-white/88 leading-relaxed">
            Gerçek potansiyelin zihnindekinden kat ve kat ileride. Yeniden değil gerçekten
            başlamak için kendine bir şans ver. Bu şans yolculuğunda, kendi değişim sürecim, 6+ yıllık
            fitness, beslenme yolculuğum ve edindiğim eğitim süreçlerim aracılığıyla, vakit kaybetmeden
            kendinle en mutlu ve özgüvenli versiyonunu beraber yaratalım.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.06 }}
          className="mt-14 md:mt-8 text-center"
        >
          <p className="text-xl font-bold tracking-heading">Endişe etme</p>
          <p className="mt-2 text-base md:text-lg text-white/88 inline-flex items-center justify-center gap-2">
            Güçlü, daha dolgun ve feminen bir görünümü hedeflerken belini daha ince ve detaylı
            formuna ulaştırabiliriz
            <span aria-hidden="true" className="inline-flex text-pink-accent">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="mt-2 -mx-4 sm:-mx-6 lg:-mx-8"
        >
          <div className="relative min-h-[340px] md:min-h-[480px] bg-transparent">
            <img
              src="/services-transformation-duo.png"
              alt="Koçluk dönüşüm karşılaştırma görseli"
              className="w-full h-auto max-h-[78vh] mx-auto object-contain"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="mt-8 -mx-4 sm:-mx-6 lg:-mx-8"
        >
          <div className="relative min-h-[340px] md:min-h-[480px] bg-transparent">
            <img
              src="/services-wide-feature.png"
              alt="Koçluk dönüşüm görseli"
              className="w-full h-auto max-h-[78vh] mx-auto object-contain"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-8 text-center"
        >
          <p className="text-xl font-bold tracking-heading">
            İster daha ince ve şekilli bir görünüm, ister daha güçlü ve dolgun bir görünüm için değişim
            sürecine başlayalım!
          </p>
        </motion.div>
      </div>
    </section>
  )
}
