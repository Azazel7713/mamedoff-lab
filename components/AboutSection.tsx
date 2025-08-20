'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import ProfileImage from './ProfileImage'

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" ref={ref} className="py-20 bg-accent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="section-title"
            >
              Haqqımda
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-body text-light-gray mb-6 leading-relaxed"
            >
              Mən Mamedoff Lab-in yaradıcısıyam və rəqəmsal məhsullar yaradıram. Hər layihədə yaradıcılıq ilə texnologiyanı birləşdirirəm. 
              Müasir veb texnologiyaları, Telegram platforması və oyun inkişafı sahəsində təcrübəyə malikəm.
              Əlaqə üçün: <a href="mailto:ruslan9bar@gmail.com" className="text-secondary hover:text-light-gray transition-colors">ruslan9bar@gmail.com</a> və ya <a href="https://wa.me/994508882320" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-light-gray transition-colors">+994 50 888 23 20</a>
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-body text-light-gray mb-8 leading-relaxed"
            >
              Hər layihə üçün unikal həll yolu təklif edirəm və müştərilərimin viziyasını həyata keçirirəm. 
              Keyfiyyət, yaradıcılıq və texniki mükəmməllik mənim əsas prinsiplərimdir.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-2">50+</div>
                <div className="text-sm text-light-gray">Tamamlanmış layihə</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-2">3+</div>
                <div className="text-sm text-light-gray">İllik təcrübə</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center"
          >
            <ProfileImage size="lg" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
