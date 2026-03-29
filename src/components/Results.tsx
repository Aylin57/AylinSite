'use client'

import { motion } from 'framer-motion'

const stats = [
  { value: '150+', label: 'Danışan' },
  { value: '120+', label: 'Dönüşüm' },
  { value: '5+', label: 'Yıllık Deneyim' },
]

const testimonials = [
  {
    quote:
      'Sadece kilo vermek değil, hayatımı değiştirdim. Aylin ile çalışmak bana disiplin ve özgüven kazandırdı. Herkese tavsiye ediyorum.',
    author: 'E.S.',
    result: '12 kg verdi, 6 ay',
  },
  {
    quote:
      'Online koçluk işe yarar mı diye şüpheliydim. Aylin sayesinde evden bile harika sonuçlar aldım. Takibi çok düzenli, her şey kişiye özel.',
    author: 'M.K.',
    result: 'Kas kütlesi artışı, 4 ay',
  },
  {
    quote:
      'Beslenme planı hayatımı kolaylaştırdı. Kalori saymadan, lezzetli yemeklerle hedefime ulaştım. Teşekkürler Aylin!',
    author: 'A.Y.',
    result: '8 kg verdi, 5 ay',
  },
]

export function Results() {
  return (
    <section id="sonuclar" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-pink-accent font-semibold uppercase tracking-[0.2em] text-sm mb-4">
            Sonuçlar
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-heading">
            GERÇEK DÖNÜŞÜMLER
            <br />
            <span className="text-pink-accent">GERÇEK İNSANLAR</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-8 md:gap-16 mb-20"
        >
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-pink-primary mb-1">
                {stat.value}
              </div>
              <div className="text-white/82 uppercase tracking-cta text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-deep-wine/50 backdrop-blur-sm border border-white/10"
            >
              <p className="text-white/90 italic mb-6 leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="flex justify-between items-center">
                <span className="font-semibold">{testimonial.author}</span>
                <span className="text-pink-accent text-sm font-medium">{testimonial.result}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
