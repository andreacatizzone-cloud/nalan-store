'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingCart, Menu, X, Phone, ChevronDown } from 'lucide-react'
import { useCart } from '@/context/CartContext'

const nav = [
  {
    label: 'Prodotti',
    href: '/prodotti',
    children: [
      { label: 'Tutti i Toner', href: '/prodotti' },
      { label: 'HP', href: '/prodotti?brand=HP' },
      { label: 'Brother', href: '/prodotti?brand=Brother' },
      { label: 'Tamburi / Drum', href: '/prodotti?tipo=tamburo' },
    ],
  },
  { label: 'B2B & Aziende', href: '/b2b' },
  { label: 'Contatti', href: '/contatti' },
]

export default function Header() {
  const { totalItems, setIsOpen } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      {/* Top bar */}
      <div style={{ background: 'var(--ink)', color: 'white' }} className="text-center py-2 text-xs font-medium tracking-wide">
        🚀 Spedizione gratuita in Italia per ordini superiori a €80 &nbsp;·&nbsp; Toner 100% Originali
      </div>

      <header
        style={{
          background: scrolled ? 'rgba(255,255,255,0.95)' : 'white',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: '1.5px solid var(--border)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          transition: 'all 0.3s ease',
          boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.06)' : 'none',
        }}
      >
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', height: 68, gap: 32 }}>
            {/* Logo */}
            <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 36, height: 36, background: 'var(--ink)', borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect x="3" y="3" width="6" height="6" rx="1.5" fill="white"/>
                  <rect x="11" y="3" width="6" height="6" rx="1.5" fill="var(--blue)"/>
                  <rect x="3" y="11" width="6" height="6" rx="1.5" fill="var(--blue)"/>
                  <rect x="11" y="11" width="6" height="6" rx="1.5" fill="white" opacity="0.4"/>
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 800, fontSize: 18, color: 'var(--ink)', letterSpacing: '-0.03em', lineHeight: 1 }}>
                  NALAN
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Store
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1 }} className="hidden md:flex">
              {nav.map((item) => (
                <div
                  key={item.label}
                  style={{ position: 'relative' }}
                  onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 4,
                      padding: '8px 14px',
                      borderRadius: 8,
                      fontWeight: 500,
                      fontSize: 15,
                      color: 'var(--text)',
                      textDecoration: 'none',
                      transition: 'all 0.15s',
                    }}
                    className="hover:bg-gray-50"
                  >
                    {item.label}
                    {item.children && <ChevronDown size={14} />}
                  </Link>
                  {item.children && activeDropdown === item.label && (
                    <div style={{
                      position: 'absolute', top: '100%', left: 0,
                      background: 'white',
                      border: '1.5px solid var(--border)',
                      borderRadius: 12, padding: 8,
                      minWidth: 200,
                      boxShadow: '0 16px 40px rgba(0,0,0,0.1)',
                      zIndex: 200,
                    }}>
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          style={{
                            display: 'block', padding: '10px 14px',
                            borderRadius: 8, fontWeight: 500, fontSize: 14,
                            color: 'var(--text)', textDecoration: 'none',
                            transition: 'background 0.15s',
                          }}
                          className="hover:bg-gray-50"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 'auto' }}>
              <a
                href="tel:+39XXXXXXXXXX"
                style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500, color: 'var(--text-muted)', textDecoration: 'none' }}
                className="hidden md:flex"
              >
                <Phone size={14} />
                <span>Assistenza</span>
              </a>

              <button
                onClick={() => setIsOpen(true)}
                style={{
                  position: 'relative',
                  background: 'var(--surface)',
                  border: 'none',
                  borderRadius: 10,
                  width: 44, height: 44,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                }}
                className="hover:bg-gray-100"
                aria-label="Carrello"
              >
                <ShoppingCart size={20} color="var(--text)" />
                {totalItems > 0 && (
                  <span style={{
                    position: 'absolute', top: -6, right: -6,
                    background: 'var(--blue)', color: 'white',
                    borderRadius: '50%', width: 20, height: 20,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11, fontWeight: 700,
                    border: '2px solid white',
                  }}>
                    {totalItems}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                style={{
                  background: 'none', border: 'none',
                  cursor: 'pointer', padding: 8,
                  display: 'flex',
                }}
                className="md:hidden"
                aria-label="Menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{
            borderTop: '1px solid var(--border)',
            background: 'white',
            padding: '16px 24px 24px',
          }}>
            {nav.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: 'block', padding: '12px 0',
                    fontWeight: 600, fontSize: 17,
                    color: 'var(--text)', textDecoration: 'none',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div style={{ paddingLeft: 16 }}>
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        style={{
                          display: 'block', padding: '10px 0',
                          fontSize: 15, color: 'var(--text-muted)',
                          textDecoration: 'none',
                        }}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link href="/b2b" onClick={() => setMobileOpen(false)}>
              <div style={{
                marginTop: 16, background: 'var(--blue)',
                color: 'white', padding: '14px 20px',
                borderRadius: 12, fontWeight: 700, textAlign: 'center',
                textDecoration: 'none',
              }}>
                Richiedi Account B2B
              </div>
            </Link>
          </div>
        )}
      </header>
    </>
  )
}
