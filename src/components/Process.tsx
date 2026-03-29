'use client'

import { motion } from 'framer-motion'
import { WhatsAppButton } from './WhatsAppButton'

const steps = [
  {
    number: '01',
    title: 'İletişime Geç',
    description:
      'WhatsApp üzerinden bana ulaş; hedeflerini diğer tüm detaylar ile konuşalım.',
  },
  {
    number: '02',
    title: 'Sana Uygun Plan Oluşturalım',
    description:
      'Hedeflerini, yaşam tarzını ve imkanlarını detaylıca konuştuktan sonra, sana özel antrenman ve beslenme planını oluşturuyorum.',
  },
  {
    number: '03',
    title: 'Haftalık Kontrol',
    description:
      'Koçluk süreci boyunca her haftanın son günü, form kontrolü ve süreçle ilgili genel değerlendirme yaptıktan sonra gerekirse planını güncelliyorum.',
  },
]

export function Process() {
  return (
    <section id="surec" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-heading">
            1:1 Koçluk Süreci
          </h2>
        </motion.div>

        <div className="space-y-8 md:space-y-0 md:grid md:grid-cols-3 md:gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="p-6 rounded-xl bg-deep-wine/50 backdrop-blur-sm border border-white/10 h-full">
                <span className="text-pink-primary/60 text-4xl font-bold mb-4 block">
                  {step.number}
                </span>
                <h3 className="text-lg font-bold mb-2 tracking-heading">{step.title}</h3>
                <p className="text-white/82 text-sm leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-pink-primary/30 -translate-y-1/2" />
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-12 flex justify-center"
        >
          <WhatsAppButton
            size="lg"
            icon={false}
            className="text-center px-6 py-3 ring-1 ring-white/35 shadow-[0_0_28px_rgba(255,255,255,0.18)] hover:shadow-[0_0_34px_rgba(255,255,255,0.24)]"
          >
            Hazırım
          </WhatsAppButton>
        </motion.div>
      </div>
    </section>
  )
}
