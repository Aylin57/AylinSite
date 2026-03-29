'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { href: '#kocluk', label: '1:1 Koçluk' },
  { href: '#motivasyon', label: 'Motivasyon' },
  { href: '#surec', label: 'Süreç' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    // #region agent log
    fetch('http://127.0.0.1:7534/ingest/66b43eaf-b8bf-4f39-b8c6-118055b04e1e', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'f3f38e' },
      body: JSON.stringify({
        sessionId: 'f3f38e',
        runId: 'white-run3-pre',
        hypothesisId: 'H1_header_mount',
        location: 'Header.tsx:16',
        message: 'Header mounted',
        data: {},
        timestamp: Date.now(),
      }),
    }).catch(() => {})
    // #endregion

    const onError = (event: ErrorEvent) => {
      // #region agent log
      fetch('http://127.0.0.1:7534/ingest/66b43eaf-b8bf-4f39-b8c6-118055b04e1e', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'f3f38e' },
        body: JSON.stringify({
          sessionId: 'f3f38e',
          runId: 'white-run3-pre',
          hypothesisId: 'H4_window_error',
          location: 'Header.tsx:window.onerror',
          message: 'Window error captured',
          data: {
            message: event.message || 'unknown',
            filename: event.filename || 'unknown',
            line: event.lineno || 0,
          },
          timestamp: Date.now(),
        }),
      }).catch(() => {})
      // #endregion
    }

    const onUnhandledRejection = (event: PromiseRejectionEvent) => {
      // #region agent log
      fetch('http://127.0.0.1:7534/ingest/66b43eaf-b8bf-4f39-b8c6-118055b04e1e', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'f3f38e' },
        body: JSON.stringify({
          sessionId: 'f3f38e',
          runId: 'white-run3-pre',
          hypothesisId: 'H5_unhandled_rejection',
          location: 'Header.tsx:window.unhandledrejection',
          message: 'Unhandled promise rejection captured',
          data: {
            reason:
              event.reason instanceof Error ? event.reason.message : String(event.reason ?? 'unknown'),
          },
          timestamp: Date.now(),
        }),
      }).catch(() => {})
      // #endregion
    }

    window.addEventListener('error', onError)
    window.addEventListener('unhandledrejection', onUnhandledRejection)
    return () => {
      window.removeEventListener('error', onError)
      window.removeEventListener('unhandledrejection', onUnhandledRejection)
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center justify-center w-auto h-auto">
            <span
              role="img"
              aria-label="Aylin Atamer"
              className="block bg-pink-primary [mask-repeat:no-repeat] [mask-size:100%_100%] [mask-position:center] w-[68px] h-[48px] md:w-[74px] md:h-[52px] md:-translate-y-[2px] transition-all duration-300 md:hover:shadow-[0_0_18px_rgba(244,91,181,0.35)]"
              style={{
                WebkitMaskImage: 'url(/logo.png)',
                maskImage: 'url(/logo.png)',
              }}
            />
          </a>

          <nav className="hidden md:flex items-center gap-3 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold uppercase tracking-cta text-white/90 border border-white/20 bg-white/[0.04] hover:bg-white/[0.1] hover:border-pink-accent/60 hover:text-pink-accent transition-all duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block" />

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white"
            aria-label="Menüyü aç"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-deep-wine/98 backdrop-blur-md border-t border-white/10"
          >
            <nav className="flex flex-col px-4 py-4 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 text-white/90 hover:text-pink-accent font-medium uppercase tracking-cta"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4" />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
