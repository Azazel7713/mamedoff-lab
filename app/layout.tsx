import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mamedoff Lab - Rəqəmsal Məhsullar',
  description: 'Veb saytlar, Telegram botlar, Mini-applar və Oyunlar yaradırıq',
  keywords: 'veb sayt, telegram bot, mini-app, oyun, azərbaycan, developer, mamedoff lab',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="az">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
