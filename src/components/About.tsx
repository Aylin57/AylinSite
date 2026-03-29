'use client'

import { motion } from 'framer-motion'
import { WhatsAppButton } from './WhatsAppButton'

export function About() {
  return (
    <section id="hakkimda" className="py-20 md:py-28 bg-deep-wine/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] max-w-md mx-auto rounded-2xl overflow-hidden bg-magenta-purple/30 border border-white/10">
              <div className="w-full h-full bg-gradient-to-b from-magenta-purple/40 to-deep-wine flex items-center justify-center">
                <span className="text-white/40 text-sm">Fotoğraf</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-pink-primary/20 rounded-full blur-2xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-pink-accent font-semibold uppercase tracking-[0.2em] text-sm mb-4">
              Hakkımda
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-heading mb-6">
              SENİN YOLCULUĞUNDA
              <br />
              <span className="text-pink-accent">YANINDA</span>
            </h2>
            <p className="text-white/82 leading-relaxed mb-4">
              Merhaba, ben Aylin. Sertifikalı kişisel antrenör ve beslenme koçu olarak
              danışanlarıma kişiye özel antrenman ve beslenme programları hazırlıyorum.
            </p>
            <p className="text-white/82 leading-relaxed mb-4">
              İnanıyorum ki herkes en iyi versiyonuna ulaşabilir. Benim işim, sana doğru
              yolu göstermek ve bu yolculukta motivasyonun, disiplinin ve desteğin olmak.
              Kısa vadeli çözümler yerine sürdürülebilir alışkanlıklar kuruyoruz — böylece
              elde ettiğin sonuçlar kalıcı olsun.
            </p>
            <p className="text-white/82 leading-relaxed mb-8">
              Hedefin kilo vermek, kas yapmak, daha enerjik hissetmek veya sadece daha
              sağlıklı bir yaşam tarzı benimsemek olsun — birlikte başaracağız.
            </p>
            <WhatsAppButton size="md">Benimle Başla</WhatsAppButton>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
