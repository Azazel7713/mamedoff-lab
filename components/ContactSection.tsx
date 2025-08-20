'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, MessageCircle, Phone, MapPin, Send } from 'lucide-react'

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contact" ref={ref} className="py-20 bg-primary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Əlaqə</h2>
          <p className="text-body text-light-gray max-w-2xl mx-auto">
            Layihəniz haqqında danışmaq istəyirsiniz? Əlaqə saxlayın və biz sizinlə görüşək.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-display font-bold text-secondary mb-8">
              Mesaj göndərin
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-secondary font-medium mb-2">
                  Adınız
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-accent border border-secondary/20 rounded-lg text-secondary placeholder-light-gray/50 focus:outline-none focus:border-secondary/40 transition-colors"
                  placeholder="Adınızı daxil edin"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-secondary font-medium mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-accent border border-secondary/20 rounded-lg text-secondary placeholder-light-gray/50 focus:outline-none focus:border-secondary/40 transition-colors"
                  placeholder="E-mail ünvanınızı daxil edin"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-secondary font-medium mb-2">
                  Mesaj
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-accent border border-secondary/20 rounded-lg text-secondary placeholder-light-gray/50 focus:outline-none focus:border-secondary/40 transition-colors resize-none"
                  placeholder="Layihəniz haqqında məlumat verin"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-secondary text-primary font-medium py-3 px-6 rounded-lg hover:bg-light-gray transition-colors flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Mesaj göndər
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl font-display font-bold text-secondary mb-8">
              Əlaqə məlumatları
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-secondary mb-2">E-mail</h4>
                  <a 
                    href="mailto:ruslan9bar@gmail.com" 
                    className="text-light-gray hover:text-secondary transition-colors"
                  >
                    ruslan9bar@gmail.com
                  </a>
                  <p className="text-light-gray text-sm">24/7 cavab veririk</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-secondary mb-2">WhatsApp & Telegram</h4>
                  <a 
                    href="https://wa.me/994508882320" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-light-gray hover:text-secondary transition-colors"
                  >
                    +994 50 888 23 20
                  </a>
                  <p className="text-light-gray text-sm">Dərhal cavab</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-secondary mb-2">Ünvan</h4>
                  <p className="text-light-gray">Bakı, Azərbaycan</p>
                  <p className="text-light-gray text-sm">Remote işləyirik</p>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-12 p-6 bg-accent rounded-2xl border border-secondary/20">
              <h4 className="text-lg font-medium text-secondary mb-4">
                Niyə biz?
              </h4>
              <ul className="space-y-2 text-light-gray">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  Pulsuz konsultasiya
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  Sürətli cavab (24 saat ərzində)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  Keyfiyyətli və müasir həllər
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  Dəstək və texniki xidmət
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
