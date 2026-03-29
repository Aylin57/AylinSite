'use client'

import { motion } from 'framer-motion'

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
    ),
    title: 'Kişiye Özel Yaklaşım',
    description:
      'Her birey farklıdır. Senin yaşam tarzın, hedeflerin ve ihtiyaçların doğrultusunda tamamen sana özel bir program hazırlıyorum.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    title: 'Sürdürülebilir Sonuçlar',
    description:
      'Hızlı çözümler yerine kalıcı alışkanlıklar. Kısa vadeli diyetler değil, yaşam boyu sürdürebileceğin bir sistem kuruyoruz.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
        />
      </svg>
    ),
    title: 'Düzenli Takip',
    description:
      'Haftalık check-in&apos;ler ve sürekli iletişim. İlerlemeni yakından takip ediyor, programını ihtiyaçlarına göre güncelliyorum.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
    title: 'Motivasyon ve Disiplin Desteği',
    description:
      'Zorlandığın anlarda yanındayım. Psikolojik destek ve motivasyonla hedefe ulaşmana yardımcı oluyorum.',
  },
]

export function WhyWorkWithMe() {
  return (
    <section id="neden-ben" className="py-20 md:py-28 bg-deep-wine/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-pink-accent font-semibold uppercase tracking-[0.2em] text-sm mb-4">
            Neden Ben?
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-heading">
            FARK YARATAN
            <br />
            <span className="text-pink-accent">YAKLAŞIM</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-xl bg-background/40 backdrop-blur-sm border border-white/5 hover:border-pink-primary/20 transition-all"
            >
              <div className="text-pink-primary mb-4">{feature.icon}</div>
              <h3 className="text-lg font-bold mb-2 tracking-heading">{feature.title}</h3>
              <p className="text-white/82 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
