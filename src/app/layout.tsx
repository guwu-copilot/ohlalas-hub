import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ohlalas - Premium Yoga & Fitness Products',
  description: 'Discover high-quality yoga mats, fitness equipment, and wellness products with AI-powered shopping assistance.',
  keywords: ['yoga', 'fitness', 'wellness', 'yoga mats', 'exercise equipment'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
