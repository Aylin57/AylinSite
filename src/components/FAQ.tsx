'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    question: 'Online koçluk nasıl ilerliyor?',
    answer:
      'WhatsApp üzerinden sürekli iletişimde kalıyoruz. Haftalık check-in\'ler, antrenman ve beslenme takibi, motivasyon desteği tamamen dijital ortamda yürüyor. Sen nerede olursan ol, yanındayım.',
  },
  {
    question: 'Beslenme planı kişiye özel mi?',
    answer:
      'Evet. Metabolizman, hedeflerin, yaşam tarzın ve beslenme tercihlerin göz önünde bulundurularak tamamen sana özel bir plan hazırlıyorum. Kalori saymadan, sürdürülebilir bir beslenme alışkanlığı kuruyoruz.',
  },
  {
    question: 'Kimler için uygun?',
    answer:
      'Kilo vermek, kas yapmak, daha fit hissetmek veya sadece sağlıklı bir yaşam tarzı benimsemek isteyen herkes için uygundur. Başlangıç seviyesinden ileri seviyeye herkesle çalışıyorum.',
  },
  {
    question: 'Ne kadar sürede sonuç alabilirim?',
    answer:
      'Bu kişiye ve hedefe göre değişir. Genellikle 4-8 haftada ilk değişimleri fark etmeye başlarsın. Kalıcı sonuçlar için en az 3 ay birlikte çalışmayı öneriyorum.',
  },
  {
    question: 'İletişime nasıl geçebilirim?',
    answer:
      'WhatsApp üzerinden bana ulaşabilirsin. "WhatsApp\'tan Başvur" butonuna tıklayarak hemen mesaj atabilir, ücretsiz ön görüşme için randevu alabilirsin.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="sss" className="py-20 md:py-28 bg-deep-wine/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-pink-accent font-semibold uppercase tracking-[0.2em] text-sm mb-4">
            SSS
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-heading">
            SIKÇA SORULAN
            <br />
            <span className="text-pink-accent">SORULAR</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-xl bg-background/60 backdrop-blur-sm border border-white/10 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors"
              >
                <span className="font-semibold">{faq.question}</span>
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  className="text-pink-primary shrink-0"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-4 text-white/82 text-sm leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
