import { Inter } from 'next/font/google'
import { AuthProvider } from './lib/AuthContext'
import Navbar from './components/Navbar'
import 'bootstrap/dist/css/bootstrap.min.css'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Scrabble WSEI',
  description: 'Projekt Scrabble - Frameworki Frontendowe',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body className={inter.className}>
        <AuthProvider>
          <Navbar />
          <main>
            {children}
          </main>
          <footer className="text-center mt-5 mb-3 text-muted">
            <small>© 2024 Projekt Scrabble - WSEI</small>
          </footer>
        </AuthProvider>
      </body>
    </html>
  )
}
