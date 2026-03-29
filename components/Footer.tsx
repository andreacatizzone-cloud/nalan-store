import Link from 'next/link'
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react'

const footerLinks = {
  Prodotti: [
    { label: 'Toner HP', href: '/prodotti?brand=HP' },
    { label: 'Toner Brother', href: '/prodotti?brand=Brother' },
    { label: 'Tamburi / Drum', href: '/prodotti?tipo=tamburo' },
    { label: 'Tutti i prodotti', href: '/prodotti' },
  ],
  Azienda: [
    { label: 'Chi siamo', href: '/chi-siamo' },
    { label: 'B2B & Aziende', href: '/b2b' },
    { label: 'Contatti', href: '/contatti' },
    { label: 'Blog / Guide', href: '/blog' },
  ],
  Assistenza: [
    { label: 'Come ordinare', href: '/faq' },
    { label: 'Spedizioni', href: '/spedizioni' },
    { label: 'Resi e rimborsi', href: '/resi' },
    { label: 'FAQ', href: '/faq' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Cookie Policy', href: '/cookie' },
    { label: 'Termini e condizioni', href: '/termini' },
    { label: 'Diritto di recesso', href: '/recesso' },
  ],
}

export default function Footer() {
  return (
    <footer>
      {/* Newsletter strip */}
      <div style={{ background: 'var(--blue)', padding: '40px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
            <div>
              <h3 style={{ color: 'white', fontSize: 20, marginBottom: 4 }}>
                Aggiornamenti e offerte riservate
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>
                Iscriviti per ricevere promozioni, guide compatibilità e notizie sui nuovi arrivi.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <input
                type="email"
                placeholder="La tua email..."
                style={{
                  padding: '12px 18px', borderRadius: 10,
                  border: 'none', outline: 'none',
                  fontFamily: 'DM Sans, sans-serif', fontSize: 15,
                  minWidth: 260,
                }}
              />
              <button className="btn-white" style={{ flexShrink: 0 }}>
                Iscriviti <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div style={{ background: 'var(--ink)', paddingTop: 56, paddingBottom: 40 }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr repeat(4, 1fr)', gap: 40, marginBottom: 48 }}>
            {/* Brand column */}
            <div>
              <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <div style={{
                  width: 36, height: 36, background: 'var(--blue)', borderRadius: 8,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <rect x="3" y="3" width="6" height="6" rx="1.5" fill="white"/>
                    <rect x="11" y="3" width="6" height="6" rx="1.5" fill="white" opacity="0.5"/>
                    <rect x="3" y="11" width="6" height="6" rx="1.5" fill="white" opacity="0.5"/>
                    <rect x="11" y="11" width="6" height="6" rx="1.5" fill="white"/>
                  </svg>
                </div>
                <div>
                  <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 800, fontSize: 18, color: 'white', letterSpacing: '-0.03em', lineHeight: 1 }}>
                    NALAN
                  </div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Store
                  </div>
                </div>
              </Link>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14, lineHeight: 1.8, marginBottom: 24 }}>
                Toner e cartucce originali HP e Brother. 
                Qualità garantita dal produttore, consegna rapida, 
                prezzi competitivi.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <a href="mailto:info@nalanstore.it" style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                  fontSize: 13, transition: 'color 0.15s',
                }}
                className="hover:text-white"
                >
                  <Mail size={14} /> info@nalanstore.it
                </a>
                <a href="tel:+39XXXXXXXXXX" style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                  fontSize: 13,
                }}>
                  <Phone size={14} /> +39 000 000 0000
                </a>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>
                  <MapPin size={14} /> Italia
                </div>
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <p style={{
                  color: 'white', fontWeight: 700, fontSize: 13,
                  textTransform: 'uppercase', letterSpacing: '0.06em',
                  marginBottom: 18,
                }}>
                  {title}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      style={{
                        color: 'rgba(255,255,255,0.45)',
                        textDecoration: 'none', fontSize: 14,
                        transition: 'color 0.15s',
                      }}
                      className="hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingTop: 24,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: 12,
          }}>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
              © {new Date().getFullYear()} Nalan SRL — P.IVA IT00000000000 — Tutti i diritti riservati
            </p>
            <div style={{ display: 'flex', gap: 20 }}>
              {['💳 Stripe', '📦 GLS', '🔒 SSL'].map((badge) => (
                <span key={badge} style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>{badge}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
