'use client'

import { motion } from 'framer-motion'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export default function Logo({ size = 'md', className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  }

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl'
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`flex items-center gap-3 ${className}`}
    >
      {/* M Symbol */}
      <div className={`${sizeClasses[size]} relative flex-shrink-0`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* M Symbol - thick white outline with curved base */}
          <path
            d="M20 20 L20 80 L35 50 L50 80 L65 50 L80 80 L80 20 L65 20 L65 60 L50 30 L35 60 L35 20 Z"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            className="text-white"
          />
        </svg>
      </div>

      {/* Text */}
      <div className="flex flex-col">
        <span className={`${textSizes[size]} font-bold text-white leading-tight`}>
          Mamedoff
        </span>
        <span className={`${textSizes[size]} font-medium text-white/90 leading-tight`}>
          Lab
        </span>
      </div>
    </motion.div>
  )
}
