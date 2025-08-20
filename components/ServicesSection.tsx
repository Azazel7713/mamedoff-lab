'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Globe, Bot, Smartphone, Gamepad2 } from 'lucide-react'

const services = [
  {
    icon: Globe,
    title: 'Veb saytların hazırlanması',
    description: 'Müasir, responsive və SEO-optimizasiya edilmiş veb saytlar yaradırıq',
    color: 'from-blue-500/20 to-cyan-500/20'
  },
  {
    icon: Bot,
    title: 'Telegram botların yaradılması',
    description: 'Avtomatlaşdırılmış və funksional Telegram botlar hazırlayırıq',
    color: 'from-purple-500/20 to-pink-500/20'
  },
  {
    icon: Smartphone,
    title: 'Telegram mini-applar',
    description: 'Telegram platforması üçün xüsusi mini-tətbiqlər yaradırıq',
    color: 'from-green-500/20 to-emerald-500/20'
  },
  {
    icon: Gamepad2,
    title: 'Oyunların hazırlanması',
    description: 'Yaradıcı və əyləncəli oyunlar hazırlayırıq',
    color: 'from-orange-500/20 to-red-500/20'
  }
]

export default function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="services" ref={ref} className="py-20 bg-primary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Xidmətlərim</h2>
          <p className="text-body text-light-gray max-w-2xl mx-auto">
            Rəqəmsal dünyada sizin ideyalarınızı həyata keçiririk. 
            Hər xidmət üçün yaradıcı və texniki həll yolu təklif edirik.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              <div className={`relative p-8 rounded-2xl bg-gradient-to-br ${service.color} border border-secondary/20 hover:border-secondary/40 transition-all duration-300 h-full`}>
                {/* Icon */}
                <div className="mb-6 flex justify-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center group-hover:bg-secondary/20 transition-colors duration-300">
                    <service.icon className="w-8 h-8 text-secondary" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-display font-bold text-secondary mb-4 text-center">
                  {service.title}
                </h3>
                
                <p className="text-body text-light-gray text-center leading-relaxed">
                  {service.description}
                </p>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 rounded-2xl border-2 border-secondary/0 group-hover:border-secondary/20 transition-all duration-300 opacity-0 group-hover:opacity-100" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-block px-8 py-4 border border-secondary/30 rounded-full">
            <p className="text-light-gray font-medium">
              Bütün layihələr üçün pulsuz konsultasiya və qiymət hesablaması
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
