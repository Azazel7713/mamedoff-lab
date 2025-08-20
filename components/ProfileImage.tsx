'use client'

import { motion } from 'framer-motion'

interface ProfileImageProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export default function ProfileImage({ size = 'lg', className = '' }: ProfileImageProps) {
  const sizeClasses = {
    sm: 'w-32 h-32',
    md: 'w-48 h-48',
    lg: 'w-80 h-80'
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className={`relative ${sizeClasses[size]} ${className}`}
    >
      {/* Profile Image Container */}
      <div className="relative w-full h-full">
        {/* Main Image */}
        <div className="w-full h-full rounded-2xl overflow-hidden border-4 border-secondary/20 shadow-2xl group">
          <img
            src="/images/profile-photo.jpg"
            alt="Mamedoff Lab - Professional Photo"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* Decorative Elements */}
        <motion.div
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-4 -right-4 w-8 h-8 border-2 border-secondary/40 rounded-full"
        />
        
        <motion.div
          animate={{ 
            rotate: [360, 0],
            scale: [1, 0.9, 1]
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-4 -left-4 w-6 h-6 border-2 border-secondary/30 rotate-45"
        />

        {/* Glow Effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-secondary/10 via-transparent to-transparent opacity-60" />
      </div>

      {/* Floating Badge */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute -bottom-6 -right-6 bg-secondary text-primary px-4 py-2 rounded-full text-sm font-medium shadow-lg"
      >
        Mamedoff Lab
      </motion.div>
    </motion.div>
  )
}
