'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { X, ExternalLink, Github } from 'lucide-react'

// Mock portfolio data - in real app this would come from database
const portfolioItems = [
  {
    id: 1,
    title: 'E-commerce Platform',
    category: 'Veb sayt',
    description: 'Müasir e-commerce platforması React və Node.js ilə hazırlanıb',
    image: '/api/placeholder/400/300',
    technologies: ['React', 'Node.js', 'MongoDB'],
    link: '#',
    github: '#'
  },
  {
    id: 2,
    title: 'Telegram News Bot',
    category: 'Telegram Bot',
    description: 'Xəbərləri avtomatik paylaşan və kateqoriyalara ayıran bot',
    image: '/api/placeholder/400/300',
    technologies: ['Python', 'Telegram API', 'SQLite'],
    link: '#',
    github: '#'
  },
  {
    id: 3,
    title: 'Task Manager App',
    category: 'Mini-app',
    description: 'Telegram üçün tapşırıqları idarə edən mini-tətbiq',
    image: '/api/placeholder/400/300',
    technologies: ['JavaScript', 'Telegram Web App', 'Firebase'],
    link: '#',
    github: '#'
  },
  {
    id: 4,
    title: '2D Platformer Game',
    category: 'Oyun',
    description: 'Unity ilə hazırlanmış 2D platformer oyun',
    image: '/api/placeholder/400/300',
    technologies: ['Unity', 'C#', 'Blender'],
    link: '#',
    github: '#'
  },
  {
    id: 5,
    title: 'Portfolio Website',
    category: 'Veb sayt',
    description: 'Yaradıcı portfolio veb saytı Next.js ilə hazırlanıb',
    image: '/api/placeholder/400/300',
    technologies: ['Next.js', 'TailwindCSS', 'Framer Motion'],
    link: '#',
    github: '#'
  },
  {
    id: 6,
    title: 'Weather Bot',
    category: 'Telegram Bot',
    description: 'Hava haqqında məlumat verən və proqnoz göstərən bot',
    image: '/api/placeholder/400/300',
    technologies: ['Python', 'OpenWeather API', 'PostgreSQL'],
    link: '#',
    github: '#'
  }
]

export default function PortfolioSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null)

  return (
    <section id="portfolio" ref={ref} className="py-20 bg-accent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Portfel</h2>
          <p className="text-body text-light-gray max-w-2xl mx-auto">
            Uğurla tamamlanmış layihələrim. Hər bir iş yaradıcılıq və texniki mükəmməlliyin nümunəsidir.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="group cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/5 to-light-gray/5 border border-secondary/20 hover:border-secondary/40 transition-all duration-300">
                {/* Image */}
                <div className="relative h-64 bg-gradient-to-br from-secondary/10 to-light-gray/10 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-secondary/20 text-secondary text-xs font-medium rounded-full">
                      {item.category}
                    </span>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-secondary/30 rounded-full flex items-center justify-center mb-4">
                        <ExternalLink className="w-8 h-8 text-secondary" />
                      </div>
                      <p className="text-secondary font-medium">Bax</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-display font-bold text-secondary mb-3">
                    {item.title}
                  </h3>
                  
                  <p className="text-body text-light-gray mb-4 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-secondary/10 text-secondary text-xs rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            Bütün işləri bax
          </motion.button>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-accent rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-display font-bold text-secondary">
                    {selectedItem.title}
                  </h3>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="text-light-gray hover:text-secondary transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="mb-6">
                  <div className="h-64 bg-gradient-to-br from-secondary/10 to-light-gray/10 rounded-xl mb-4" />
                  <p className="text-body text-light-gray leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-medium text-secondary mb-3">İstifadə edilən texnologiyalar:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-2 bg-secondary/10 text-secondary text-sm rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <a
                    href={selectedItem.link}
                    className="flex items-center gap-2 px-6 py-3 bg-secondary text-primary font-medium rounded-lg hover:bg-light-gray transition-colors"
                  >
                    <ExternalLink size={20} />
                    Layihəni bax
                  </a>
                  <a
                    href={selectedItem.github}
                    className="flex items-center gap-2 px-6 py-3 border border-secondary text-secondary font-medium rounded-lg hover:bg-secondary hover:text-primary transition-colors"
                  >
                    <Github size={20} />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
