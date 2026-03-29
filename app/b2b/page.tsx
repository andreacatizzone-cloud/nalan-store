'use client'
import { useState } from 'react'
import { Building2, CheckCircle, ArrowRight, Users, FileText, RefreshCw, HeadphonesIcon, Send } from 'lucide-react'

const benefits = [
  {
    icon: '💰',
    title: 'Prezzi riservati',
    desc: 'Sconti volume progressivi dal 10% al 25% in base ai volumi mensili. Più ordini, più risparmi.',
  },
  {
    icon: '🧾',
    title: 'Fatturazione professionale',
    desc: 'Fatture con partita IVA, gestione split payment, pagamento a 30/60 giorni per clienti consolidati.',
  },
  {
    icon: '🔄',
    title: 'Ordini ricorrenti',
    desc: 'Imposta riordini automatici mensili o bimestrali. Non rimanere mai senza scorte.',
  },
  {
    icon: '📦',
    title: 'Magazzino dedicato',
    desc: 'Riserviamo stock per i tuoi toner più usati. Zero rischi di out-of-stock.',
  },
  {
    icon: '📞',
    title: 'Account manager dedicato',
    desc: 'Un referente personale per preventivi rapidi, supporto tecnico e gestione resi.',
  },
  {
    icon: '🚚',
    title: 'Spedizione prioritaria',
    desc: 'Spedizione gratuita su tutti gli ordini B2B. Consegna espressa disponibile su richiesta.',
  },
]

const tiers = [
  { name: 'Start', threshold: '€300/mese', discount: '10%', features: ['Prezzi riservati', 'Fattura elettronica', 'Supporto email'] },
  { name: 'Pro', threshold: '€800/mese', discount: '15%', features: ['Tutto Start +', 'Account manager', 'Spedizione prioritaria', 'Pagamento a 30gg'], highlight: true },
  { name: 'Enterprise', threshold: '€2.000/mese', discount: '25%', features: ['Tutto Pro +', 'Magazzino dedicato', 'Riordino automatico', 'Pagamento a 60gg', 'SLA garantito'] },
]

export default function B2BPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    company: '', vat: '', name: '', email: '', phone: '',
    role: '', printers: '', monthlyVolume: '', notes: '',
  })

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setSubmitted(true)
    setLoading(false)
  }

  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'var(--ink)', padding: '80px 0', position: 'relative', overflow: 'hidden' }}>
        <div className="noise-overlay" />
        <div style={{
          position: 'absolute', top: -150, right: -150,
          width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(26,86,255,0.15) 0%, transparent 70%)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 640 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(26,86,255,0.15)',
              border: '1px solid rgba(26,86,255,0.3)',
              borderRadius: 100, padding: '6px 14px', marginBottom: 24,
            }}>
              <Building2 size={13} color="#5B8EFF" />
              <span style={{ color: '#5B8EFF', fontSize: 13, fontWeight: 600 }}>
                Soluzioni B2B per Aziende e Professionisti
              </span>
            </div>
            <h1 style={{ color: 'white', fontSize: 'clamp(36px, 6vw, 64px)', marginBottom: 20 }}>
              Il tuo fornitore di toner.<br />
              <span style={{ background: 'linear-gradient(135deg, #1A56FF, #5B8EFF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Affidabile. Conveniente.
              </span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 17, lineHeight: 1.8, marginBottom: 40 }}>
              Gestisci i consumabili della tua azienda senza pensieri. 
              Account dedicato, prezzi riservati, fatturazione professionale 
              e un team che conosce il tuo parco macchine.
            </p>
            <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
              {[
                { num: '10–25%', label: 'Sconto riservato' },
                { num: '24/48h', label: 'Consegna garantita' },
                { num: '30gg', label: 'Pagamento dilazionato' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 32, fontWeight: 800, color: 'white' }}>{num}</div>
                  <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{ color: 'var(--blue)', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
              Vantaggi B2B
            </p>
            <h2 style={{ fontSize: 'clamp(26px, 4vw, 36px)' }}>
              Tutto quello che ti serve, senza complicazioni
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
            {benefits.map((b) => (
              <div key={b.title} style={{
                background: 'white', borderRadius: 16,
                border: '1.5px solid var(--border)',
                padding: 28,
                transition: 'all 0.2s',
              }}
              className="product-card"
              >
                <span style={{ fontSize: 32, marginBottom: 16, display: 'block' }}>{b.icon}</span>
                <h3 style={{ fontSize: 18, marginBottom: 10 }}>{b.title}</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: 14 }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing tiers */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 'clamp(26px, 4vw, 36px)', marginBottom: 12 }}>
              Piani B2B
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 16 }}>
              Più acquisti, più risparmi. Automaticamente.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, maxWidth: 900, margin: '0 auto' }}>
            {tiers.map((tier) => (
              <div key={tier.name} style={{
                background: tier.highlight ? 'var(--ink)' : 'white',
                border: tier.highlight ? 'none' : '1.5px solid var(--border)',
                borderRadius: 20, padding: 32,
                position: 'relative',
                transform: tier.highlight ? 'scale(1.04)' : 'scale(1)',
              }}>
                {tier.highlight && (
                  <div style={{
                    position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)',
                    background: 'var(--blue)', color: 'white',
                    padding: '4px 16px', borderRadius: 100,
                    fontSize: 11, fontWeight: 700, letterSpacing: '0.06em',
                    whiteSpace: 'nowrap',
                  }}>
                    PIÙ SCELTO
                  </div>
                )}
                <p style={{ color: tier.highlight ? 'rgba(255,255,255,0.5)' : 'var(--text-muted)', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
                  {tier.name}
                </p>
                <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 48, fontWeight: 800, color: tier.highlight ? 'white' : 'var(--ink)', marginBottom: 4 }}>
                  {tier.discount}
                </div>
                <p style={{ color: tier.highlight ? 'rgba(255,255,255,0.5)' : 'var(--text-muted)', fontSize: 14, marginBottom: 24 }}>
                  di sconto · da {tier.threshold}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
                  {tier.features.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <CheckCircle size={16} color={tier.highlight ? '#5B8EFF' : 'var(--blue)'} />
                      <span style={{ fontSize: 14, color: tier.highlight ? 'rgba(255,255,255,0.8)' : 'var(--text)' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <a
                  href="#richiesta"
                  style={{
                    display: 'block', textAlign: 'center',
                    background: tier.highlight ? 'var(--blue)' : 'var(--ink)',
                    color: 'white', padding: '12px 24px',
                    borderRadius: 10, fontWeight: 700, fontSize: 14,
                    textDecoration: 'none', transition: 'all 0.2s',
                  }}
                >
                  Inizia ora
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request form */}
      <section id="richiesta" style={{ background: 'var(--surface)', padding: '72px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 56, alignItems: 'start', maxWidth: 1000, margin: '0 auto' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', marginBottom: 16 }}>
                Apri il tuo account B2B
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 32 }}>
                Compila il form e ti ricontattiamo entro 24 ore lavorative 
                con una proposta personalizzata basata sul tuo parco macchine 
                e i volumi stimati.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { icon: CheckCircle, text: 'Nessun costo di attivazione' },
                  { icon: CheckCircle, text: 'Nessun minimo d\'ordine' },
                  { icon: CheckCircle, text: 'Prezzi attivi dal primo ordine' },
                  { icon: CheckCircle, text: 'Risposta entro 24h lavorative' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Icon size={18} color="var(--blue)" />
                    <span style={{ fontWeight: 500 }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {submitted ? (
              <div style={{
                background: 'white', borderRadius: 20,
                border: '1.5px solid var(--border)',
                padding: 48, textAlign: 'center',
              }}>
                <div style={{
                  width: 64, height: 64, background: '#D1FAE5',
                  borderRadius: '50%', margin: '0 auto 20px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <CheckCircle size={32} color="#10B981" />
                </div>
                <h3 style={{ fontSize: 22, marginBottom: 12 }}>Richiesta inviata!</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  Ottimo! Abbiamo ricevuto la tua richiesta. 
                  Il nostro team ti contatterà entro 24 ore lavorative 
                  con una proposta personalizzata.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  background: 'white', borderRadius: 20,
                  border: '1.5px solid var(--border)',
                  padding: 32,
                  display: 'flex', flexDirection: 'column', gap: 14,
                }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input className="form-input" placeholder="Ragione Sociale *" required value={form.company} onChange={set('company')} />
                  <input className="form-input" placeholder="Partita IVA *" required value={form.vat} onChange={set('vat')} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input className="form-input" placeholder="Nome e Cognome *" required value={form.name} onChange={set('name')} />
                  <input className="form-input" placeholder="Ruolo / Funzione" value={form.role} onChange={set('role')} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input className="form-input" type="email" placeholder="Email aziendale *" required value={form.email} onChange={set('email')} />
                  <input className="form-input" type="tel" placeholder="Telefono *" required value={form.phone} onChange={set('phone')} />
                </div>
                <input className="form-input" placeholder="Modelli stampanti in uso (es: Brother HL-L8260CDW, HP M452)" value={form.printers} onChange={set('printers')} />
                <select className="form-input" value={form.monthlyVolume} onChange={set('monthlyVolume')}>
                  <option value="">Spesa mensile stimata in toner...</option>
                  <option value="100-300">€100 – €300/mese</option>
                  <option value="300-800">€300 – €800/mese</option>
                  <option value="800-2000">€800 – €2.000/mese</option>
                  <option value="2000+">Oltre €2.000/mese</option>
                </select>
                <textarea
                  className="form-input"
                  placeholder="Note aggiuntive, esigenze particolari..."
                  rows={3}
                  value={form.notes}
                  onChange={set('notes')}
                  style={{ resize: 'vertical' }}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary"
                  style={{ justifyContent: 'center', padding: '16px', fontSize: 16, marginTop: 4 }}
                >
                  {loading ? 'Invio in corso...' : (
                    <><Send size={16} /> Invia richiesta B2B</>
                  )}
                </button>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>
                  I tuoi dati non saranno condivisi con terzi. Vedi la nostra{' '}
                  <a href="/privacy" style={{ color: 'var(--blue)' }}>Privacy Policy</a>.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
