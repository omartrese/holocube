import type { Metadata } from 'next'
import { Orbitron, Space_Mono } from 'next/font/google'
import './globals.css'
import Loader from '@/components/Loader'
import CustomCursor from '@/components/CustomCursor'
import Navbar from '@/components/Navbar'

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
  variable: '--font-orbitron',
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'HoloCube | HoloSphere Technologies',
  description: 'El asistente holográfico 3D impulsado por IA. Proyecta el futuro del aprendizaje.',
  keywords: ['HoloCube', 'holografía', 'IA educativa', 'asistente 3D', 'HoloSphere'],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${orbitron.variable} ${spaceMono.variable} h-full`}
    >
      <body className="min-h-dvh flex flex-col bg-[#050508] text-white overflow-x-hidden">
        <Loader />
        <CustomCursor />
        <Navbar />
        {children}
      </body>
    </html>
  )
}
