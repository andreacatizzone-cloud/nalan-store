import Link from 'next/link'
import { ArrowRight, Shield, Truck, Clock, Award, ChevronRight, Star, Building2, Zap } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import PrinterSearch from '@/components/PrinterSearch'
import { getBestSellers, getProductsByBrand, getFeaturedProducts } from '@/data/products'

export default function HomePage() {
  const bestSellers = getBestSellers()
  const hpProducts = getProductsByBrand('HP').filter(p => p.inStock).slice(0, 4)
  const brotherProducts = getProductsByBrand('Brother').filter(p => p.inStock).slice(0, 4)

  return (
    <>
      {/* ── HERO ────────────────────────────────────────────────────── */}
      <section style={{
        background: 'var(--ink)',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 80,
        paddingBottom: 80,
      }}>
        <div className="noise-overlay" />
        <div className="grid-pattern" style={{ position: 'absolute', inset: 0 }} />

        {/* Accent blobs */}
        <div style={{
          position: 'absolute', top: -100, right: -100,
          width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(26,86,255,0.2) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: -150, left: -100,
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(26,86,255,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 760 }}>
            {/* Pill label */}
            <div className="animate-fade-up-1" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(26,86,255,0.15)',
              border: '1px solid rgba(26,86,255,0.3)',
              borderRadius: 100, padding: '6px 14px',
              marginBottom: 28,
            }}>
              <Zap size={13} color="#5B8EFF" fill="#5B8EFF" />
              <span style={{ color: '#5B8EFF', fontSize: 13, fontWeight: 600 }}>
                Toner 100% Originali · Spedizione 24/48h
              </span>
            </div>

            <h1 className="animate-fade-up-2" style={{
              color: 'white',
              fontSize: 'clamp(42px, 7vw, 80px)',
              marginBottom: 24,
            }}>
              Il Toner Originale.{' '}
              <span style={{
                background: 'linear-gradient(135deg, #1A56FF, #5B8EFF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Senza Compromessi.
              </span>
            </h1>

            <p className="animate-fade-up-3" style={{
              color: 'rgba(255,255,255,0.6)',
              fontSize: 18, lineHeight: 1.7,
              maxWidth: 540, marginBottom: 40,
            }}>
              Oltre 30 referenze originali HP e Brother. Garanzia del produttore, 
              prezzi competitivi, account dedicati per aziende e professionisti.
            </p>

            <div className="animate-fade-up-4" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href="/prodotti" className="btn-white">
                Sfoglia il Catalogo <ArrowRight size={16} />
              </Link>
              <Link href="/b2b" className="btn-secondary" style={{ color: 'rgba(255,255,255,0.8)', borderColor: 'rgba(255,255,255,0.2)' }}>
                Account B2B / Aziende
              </Link>
            </div>
          </div>

          {/* Stats row */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: 1,
            marginTop: 64,
            background: 'rgba(255,255,255,0.06)',
            borderRadius: 16,
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            {[
              { num: '30+', label: 'Referenze' },
              { num: '24/48h', label: 'Spedizione' },
              { num: '100%', label: 'Originali' },
              { num: '5★', label: 'Soddisfazione' },
            ].map((stat) => (
              <div key={stat.label} style={{
                padding: '24px 28px',
                textAlign: 'center',
              }}>
                <div style={{
                  fontFamily: 'Bricolage Grotesque, sans-serif',
                  fontSize: 32, fontWeight: 800,
                  color: 'white', marginBottom: 4,
                }}>
                  {stat.num}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, fontWeight: 500 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRINTER SEARCH ─────────────────────────────────────────── */}
      <section style={{ background: 'var(--blue)', padding: '40px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
            <div>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: 500, marginBottom: 4 }}>
                Ricerca rapida
              </p>
              <h2 style={{
                fontFamily: 'Bricolage Grotesque, sans-serif',
                color: 'white', fontSize: 22, fontWeight: 700,
              }}>
                Trova il toner per la tua stampante
              </h2>
            </div>
            <div style={{ flex: 1, minWidth: 280 }}>
              <PrinterSearch />
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BADGES ───────────────────────────────────────────── */}
      <section style={{ background: 'var(--surface)', padding: '40px 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 24,
          }}>
            {[
              { icon: Shield, title: 'Garanzia Originale', desc: 'Tutti i prodotti sono 100% originali HP e Brother' },
              { icon: Truck, title: 'Spedizione 24/48h', desc: 'Consegna rapida in tutta Italia. Gratis sopra €80' },
              { icon: Clock, title: 'Reso Facile', desc: '30 giorni per il reso. Nessuna domanda.' },
              { icon: Award, title: 'Supporto Tecnico', desc: 'Team specializzato per assistenza pre e post-vendita' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} style={{
                display: 'flex', gap: 16, alignItems: 'flex-start',
                padding: 20,
                background: 'white',
                borderRadius: 14,
                border: '1.5px solid var(--border)',
              }}>
                <div style={{
                  width: 44, height: 44, background: 'var(--blue-light)',
                  borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={20} color="var(--blue)" />
                </div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{title}</p>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEST SELLERS ───────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p style={{ color: 'var(--blue)', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
                Catalogo
              </p>
              <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}>
                I Più Venduti
              </h2>
            </div>
            <Link href="/prodotti" style={{
              display: 'flex', alignItems: 'center', gap: 6,
              color: 'var(--blue)', fontWeight: 600, fontSize: 14,
              textDecoration: 'none',
            }}>
              Vedi tutto <ChevronRight size={16} />
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
            gap: 20,
          }}>
            {bestSellers.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ── HP SECTION ─────────────────────────────────────────────── */}
      <section style={{ background: 'var(--surface)', padding: '64px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: 40, alignItems: 'start' }}>
            <div>
              <div style={{
                width: 64, height: 64,
                background: '#0096D6',
                borderRadius: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 20,
              }}>
                <span style={{ color: 'white', fontWeight: 900, fontSize: 20, letterSpacing: '-1px' }}>HP</span>
              </div>
              <h2 style={{ fontSize: 32, marginBottom: 12 }}>Toner HP<br/>Originali</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 24, fontSize: 15 }}>
                Cartucce HP originali per LaserJet Pro e Color LaserJet. 
                Serie 59, 26, 30, 201, 410, 415.
              </p>
              <Link href="/prodotti?brand=HP" className="btn-primary">
                Tutti i Toner HP <ArrowRight size={16} />
              </Link>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: 16,
            }}>
              {hpProducts.map((product) => (
                <ProductCard key={product.id} product={product} compact />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BROTHER SECTION ────────────────────────────────────────── */}
      <section style={{ padding: '64px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: 40, alignItems: 'start' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: 16,
            }}>
              {brotherProducts.map((product) => (
                <ProductCard key={product.id} product={product} compact />
              ))}
            </div>
            <div>
              <div style={{
                width: 64, height: 64,
                background: '#003087',
                borderRadius: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 20,
              }}>
                <span style={{ color: 'white', fontWeight: 900, fontSize: 12, letterSpacing: '-0.5px' }}>BROTHER</span>
              </div>
              <h2 style={{ fontSize: 32, marginBottom: 12 }}>Toner Brother<br/>Originali</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 24, fontSize: 15 }}>
                Cartucce e tamburi Brother per HL, DCP, MFC. 
                Serie TN247, TN326, TN423, TN3600, DR3600.
              </p>
              <Link href="/prodotti?brand=Brother" className="btn-primary">
                Tutti i Toner Brother <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── B2B CALLOUT ────────────────────────────────────────────── */}
      <section style={{
        background: 'var(--ink)',
        padding: '72px 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div className="noise-overlay" />
        <div style={{
          position: 'absolute', top: -200, right: -200,
          width: 700, height: 700,
          background: 'radial-gradient(circle, rgba(26,86,255,0.12) 0%, transparent 70%)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
            <div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'rgba(26,86,255,0.15)',
                border: '1px solid rgba(26,86,255,0.3)',
                borderRadius: 100, padding: '6px 14px', marginBottom: 24,
              }}>
                <Building2 size={13} color="#5B8EFF" />
                <span style={{ color: '#5B8EFF', fontSize: 13, fontWeight: 600 }}>
                  Per Aziende e Professionisti
                </span>
              </div>
              <h2 style={{ color: 'white', fontSize: 'clamp(28px, 4vw, 42px)', marginBottom: 20 }}>
                Gestisci i tuoi<br/>ordini come un pro
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, marginBottom: 32, fontSize: 16 }}>
                Account B2B dedicato con prezzi riservati, fatturazione immediata 
                con numero di P.IVA, ordini ricorrenti programmati e assistenza prioritaria.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link href="/b2b" className="btn-white">
                  Apri Account B2B <ArrowRight size={16} />
                </Link>
                <a href="mailto:b2b@nalanstore.it" className="btn-secondary" style={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.2)' }}>
                  Contattaci
                </a>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { emoji: '💰', title: 'Prezzi riservati', desc: 'Sconti volume dal 10% in su su ordini ricorrenti' },
                { emoji: '🧾', title: 'Fatturazione immediata', desc: 'Fatture con P.IVA, pagamento a 30/60 giorni' },
                { emoji: '🔄', title: 'Riordino automatico', desc: 'Imposta ordini programmati, non rimanere mai senza toner' },
                { emoji: '📞', title: 'Supporto dedicato', desc: 'Referente personale per il tuo account aziendale' },
              ].map((item) => (
                <div key={item.title} style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 14,
                  padding: '16px 20px',
                  display: 'flex', gap: 14, alignItems: 'flex-start',
                }}>
                  <span style={{ fontSize: 22 }}>{item.emoji}</span>
                  <div>
                    <p style={{ color: 'white', fontWeight: 600, marginBottom: 4 }}>{item.title}</p>
                    <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ───────────────────────────────────────────── */}
      <section style={{ background: 'var(--surface)', padding: '64px 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: 40, fontSize: 'clamp(24px, 3vw, 32px)' }}>
            Cosa dicono i nostri clienti
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 20,
          }}>
            {[
              { name: 'Marco R.', role: 'Responsabile IT, Studio Legale', text: 'Utilizziamo Nalan da oltre un anno per tutti i nostri toner HP. Prezzi ottimi, spedizione sempre puntuale. Consigliato.' },
              { name: 'Giulia P.', role: 'Office Manager', text: 'Finalmente un fornitore affidabile per i toner Brother. I prodotti originali fanno la differenza rispetto ai compatibili che usavamo prima.' },
              { name: 'Alessandro M.', role: 'Libero professionista', text: 'Ordinato il TN3600XXL per la mia Brother MFC. Arrivato in 24h, perfettamente funzionante. Il rapporto qualità/prezzo è eccellente.' },
            ].map((review) => (
              <div key={review.name} style={{
                background: 'white',
                borderRadius: 16,
                padding: 24,
                border: '1.5px solid var(--border)',
              }}>
                <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </div>
                <p style={{ color: 'var(--text)', lineHeight: 1.7, marginBottom: 16, fontSize: 14 }}>
                  "{review.text}"
                </p>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 14 }}>{review.name}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
