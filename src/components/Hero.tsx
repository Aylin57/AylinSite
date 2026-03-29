'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { WhatsAppButton } from './WhatsAppButton'

export function Hero() {
  useEffect(() => {
    // #region agent log
    fetch('http://127.0.0.1:7534/ingest/66b43eaf-b8bf-4f39-b8c6-118055b04e1e', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'f3f38e' },
      body: JSON.stringify({
        sessionId: 'f3f38e',
        runId: 'white-run3-pre',
        hypothesisId: 'H2_hero_mount',
        location: 'Hero.tsx:7',
        message: 'Hero mounted',
        data: {},
        timestamp: Date.now(),
      }),
    }).catch(() => {})
    // #endregion
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-primary/10 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-primary/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-magenta-purple/30 rounded-full blur-[80px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white/95 font-semibold italic tracking-[0.08em] text-2xl sm:text-3xl mb-12 sm:mb-16"
        >
          Aylin Atamer × Coaching
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-pink-accent font-semibold uppercase tracking-[0.2em] text-sm mb-4"
        >
          <span className="invisible select-none pointer-events-none" aria-hidden>
            HAYALİNDEKİ FİZİĞE VE
          </span>
          <br />
          HAYALİNDEKİ FİZİĞE VE
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-6"
        >
          EN İYİ VERSİYONUNA
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-primary to-pink-accent">
            ULAŞ
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-white/82 max-w-2xl mx-auto mb-10"
        >
          Tamamen sana ve hedeflerine özel tasarlanmış antrenman ve beslenme planı ile
          sürdürülebilir sonuçlara ulaş. Doğrudan hedefine yönelik antrenman programı,
          çeşitlendirilmiş ve özel tarifler eşliğinde beslenme planı, düzenli kontroller ve
          motivasyon desteği ile dönüşümünü birlikte gerçekleştirelim.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <WhatsAppButton size="lg">Benimle İletişime Geç</WhatsAppButton>
          <div className="relative">
            <div className="absolute -top-2 -right-2 z-10 rounded-full bg-pink-primary/20 border border-pink-primary/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-pink-accent">
              Çok Yakında
            </div>
            <div
              aria-disabled="true"
              className="inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-cta rounded-lg px-8 py-4 text-lg bg-deep-wine text-white border border-white/20 opacity-70 cursor-not-allowed select-none"
            >
              <span className="w-5 h-5 inline-flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M7 14c-1.2 0-2.2-1-2.2-2.2V10c0-1.2 1-2.2 2.2-2.2h10c1.2 0 2.2 1 2.2 2.2v1.8c0 1.2-1 2.2-2.2 2.2H7Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.95"
                  />
                  <path
                    d="M9 12h6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M6.3 11.2c.4-1.2 1.4-1.9 2.7-1.9M17.7 11.2c-.4-1.2-1.4-1.9-2.7-1.9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                </svg>
              </span>
              Programlar
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.38 }}
          className="block mt-6 md:mt-8"
        >
          <div className="relative">
            <img
              src="/hero-desktop-main.png"
              alt="Koçluk görseli"
              className="w-screen max-w-none relative left-1/2 -translate-x-1/2 h-auto max-h-[70vh] md:max-h-[78vh] object-contain"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 w-screen max-w-none left-1/2 -translate-x-1/2 bg-gradient-to-b from-transparent via-transparent to-background/30"
            />
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </motion.div>
      </div>
    </section>
  )
}
