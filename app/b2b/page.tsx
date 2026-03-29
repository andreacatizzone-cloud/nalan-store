'use client'
import { useState } from 'react'
import { Building2, CheckCircle, Send, Shield, Lock } from 'lucide-react'

const benefits = [
  { icon: '🧾', title: 'Fatturazione professionale', desc: 'Fattura elettronica con P.IVA su ogni ordine, emessa entro 24h. Gestione split payment e reverse charge per clienti intra-UE.' },
  { icon: '📦', title: 'Stock riservato', desc: 'I tuoi modelli sempre disponibili. Riserviamo unità del tuo parco macchine in magazzino, così non rimani mai senza toner nei momenti critici.' },
  { icon: '🔄', title: 'Riordino automatico', desc: 'Imposta una cadenza mensile o bimestrale. Il toner arriva prima che finisca, senza che tu debba ricordarti di ordinarlo.' },
  { icon: '⏱️', title: 'Consegna prioritaria', desc: 'Gli ordini B2B vengono processati per primi. Spedizione garantita entro 24h lavorative su tutto il catalogo.' },
  { icon: '💳', title: 'Pagamento a 30/60 giorni', desc: 'Per clienti consolidati gestiamo pagamento differito con bonifico bancario. Zero interessi, zero costi aggiuntivi.' },
  { icon: '📞', title: 'Account manager dedicato', desc: 'Un referente personale che conosce il tuo parco macchine, risponde in giornata e gestisce resi e sostituzioni senza burocrazia.' },
]

const plans = [
  {
    id: 'essenziale', name: 'Essenziale', icon: '🏢',
    tagline: 'Per studi e PMI', threshold: 'Da 2 ordini/anno',
    discount: '3%', discountNote: 'su ogni ordine', highlight: false,
    features: ['Sconto 3% su tutto il catalogo', 'Spedizione sempre gratuita', 'Fattura elettronica immediata', 'Supporto email dedicato', 'Storico ordini scaricabile'],
    ideal: 'Ideale per: studi legali, commercialisti, agenzie, uffici fino a 5 persone',
    cta: 'Attiva gratuitamente',
  },
  {
    id: 'business', name: 'Business', icon: '🏬',
    tagline: 'Per aziende con più stampanti', threshold: 'Da 5 ordini/anno',
    discount: '5%', discountNote: 'su ogni ordine', highlight: true,
    features: ['Sconto 5% su tutto il catalogo', 'Spedizione gratuita e prioritaria', 'Fattura con P.IVA e DDT', 'Pagamento a 30 giorni (b.b.)', 'Stock riservato sui tuoi modelli', 'Riordino automatico programmabile', 'Sostituzione rapida per difetti'],
    ideal: 'Ideale per: aziende con 5–20 stampanti, uffici HR, studi medici',
    cta: 'Richiedi account Business',
  },
  {
    id: 'enterprise', name: 'Enterprise', icon: '🏭',
    tagline: 'Per grandi strutture e rivenditori', threshold: 'Volumi personalizzati',
    discount: '5%', discountNote: '+ condizioni dedicate', highlight: false,
    features: ['Sconto 5% + prezzi bloccati 12 mesi', 'Account manager dedicato', 'SLA consegna garantito 24h', 'Pagamento a 60 giorni (b.b.)', 'Magazzino riservato multi-modello', 'Reportistica consumi mensile', 'Gestione resi centralizzata'],
    ideal: 'Ideale per: grandi aziende, catene retail, rivenditori, PA',
    cta: 'Parla con noi',
  },
]

export default function B2BPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('')
  const [form, setForm] = useState({ company: '', vat: '', name: '', email: '', phone: '', role: '', printers: '', monthlyVolume: '', notes: '' })
  const set = (f: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm(p => ({ ...p, [f]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true)
    try { await fetch('/api/b2b-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, plan: selectedPlan }) }) } catch (_) {}
    setSubmitted(true); setLoading(false)
  }

  return (
    <div>
      <section style={{ background: 'var(--ink)', padding: '80px 0', position: 'relative', overflow: 'hidden' }}>
        <div className="noise-overlay" />
        <div style={{ position: 'absolute', top: -150, right: -150, width: 600, height: 600, background: 'radial-gradient(circle, rgba(26,86,255,0.15) 0%, transparent 70%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: 700 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(26,86,255,0.15)', border: '1px solid rgba(26,86,255,0.3)', borderRadius: 100, padding: '6px 16px', marginBottom: 28 }}>
            <Building2 size={13} color="#5B8EFF" />
            <span style={{ color: '#5B8EFF', fontSize: 13, fontWeight: 600 }}>Soluzioni B2B — Nalan SRL</span>
          </div>
          <h1 style={{ color: 'white', fontSize: 'clamp(36px, 6vw, 58px)', marginBottom: 20 }}>
            Non solo toner.<br />
            <span style={{ background: 'linear-gradient(135deg, #1A56FF, #5B8EFF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Un servizio che funziona.</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            Smetti di pensare ai consumabili. Account dedicato, fatturazione automatica, stock riservato e un referente che conosce le tue stampanti.
          </p>
          <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
            {[{ icon: '📦', val: 'Zero', label: 'Rotture di stock' }, { icon: '🧾', val: '24h', label: 'Fattura emessa' }, { icon: '🚚', val: '100%', label: 'Spedizioni gratuite' }].map(({ icon, val, label }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 24 }}>{icon}</span>
                <div>
                  <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 26, fontWeight: 800, color: 'white', lineHeight: 1 }}>{val}</div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{ color: 'var(--blue)', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>Perché scegliere Nalan B2B</p>
            <h2 style={{ fontSize: 'clamp(24px, 4vw, 36px)' }}>Il fornitore che non ti fa perdere tempo</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 20 }}>
            {benefits.map(b => (
              <div key={b.title} className="product-card" style={{ background: 'white', borderRadius: 16, border: '1.5px solid var(--border)', padding: 26 }}>
                <span style={{ fontSize: 28, marginBottom: 14, display: 'block' }}>{b.icon}</span>
                <h3 style={{ fontSize: 16, marginBottom: 8 }}>{b.title}</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: 14 }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 'clamp(24px, 4vw, 36px)', marginBottom: 12 }}>Scegli il piano giusto</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 16 }}>Attivazione gratuita, nessun minimo d'ordine, disdetta senza penali.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 960, margin: '0 auto' }}>
            {plans.map(plan => (
              <div key={plan.id} style={{ background: plan.highlight ? 'var(--ink)' : 'white', border: plan.highlight ? 'none' : '1.5px solid var(--border)', borderRadius: 20, padding: 32, position: 'relative', transform: plan.highlight ? 'scale(1.03)' : 'scale(1)', boxShadow: plan.highlight ? '0 20px 60px rgba(0,0,0,0.2)' : 'none' }}>
                {plan.highlight && (
                  <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', background: 'var(--blue)', color: 'white', padding: '5px 18px', borderRadius: 100, fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>PIÙ SCELTO</div>
                )}
                <div style={{ fontSize: 28, marginBottom: 12 }}>{plan.icon}</div>
                <p style={{ color: plan.highlight ? 'rgba(255,255,255,0.4)' : 'var(--text-muted)', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>{plan.name}</p>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: plan.highlight ? 'white' : 'var(--ink)', marginBottom: 16, lineHeight: 1.2 }}>{plan.tagline}</h3>
                <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: 6, background: plan.highlight ? 'rgba(26,86,255,0.2)' : 'var(--blue-light)', borderRadius: 10, padding: '8px 14px', marginBottom: 6 }}>
                  <span style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 30, fontWeight: 800, color: plan.highlight ? 'white' : 'var(--blue-dark)' }}>{plan.discount}</span>
                  <span style={{ fontSize: 13, color: plan.highlight ? 'rgba(255,255,255,0.6)' : 'var(--blue)', fontWeight: 500 }}>{plan.discountNote}</span>
                </div>
                <p style={{ color: plan.highlight ? 'rgba(255,255,255,0.3)' : 'var(--text-muted)', fontSize: 12, marginBottom: 24 }}>{plan.threshold}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                  {plan.features.map(text => (
                    <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <CheckCircle size={14} color={plan.highlight ? '#5B8EFF' : 'var(--blue)'} style={{ flexShrink: 0, marginTop: 2 }} />
                      <span style={{ fontSize: 13, color: plan.highlight ? 'rgba(255,255,255,0.75)' : 'var(--text)', lineHeight: 1.4 }}>{text}</span>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: 11, color: plan.highlight ? 'rgba(255,255,255,0.3)' : 'var(--text-muted)', marginBottom: 20, lineHeight: 1.5, borderTop: `1px solid ${plan.highlight ? 'rgba(255,255,255,0.08)' : 'var(--border)'}`, paddingTop: 14 }}>{plan.ideal}</p>
                <a href="#richiesta" onClick={() => setSelectedPlan(plan.name)} style={{ display: 'block', textAlign: 'center', background: plan.highlight ? 'var(--blue)' : 'var(--ink)', color: 'white', padding: '13px 24px', borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>{plan.cta} →</a>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 36, flexWrap: 'wrap' }}>
            {[{ icon: Lock, text: 'Nessun vincolo contrattuale' }, { icon: CheckCircle, text: 'Attivazione gratuita in 24h' }, { icon: Shield, text: 'Prezzi trasparenti, zero costi nascosti' }].map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: 13 }}>
                <Icon size={15} color="var(--blue)" />{text}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="richiesta" style={{ background: 'var(--surface)', padding: '72px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 56, alignItems: 'start', maxWidth: 1000, margin: '0 auto' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(22px, 3vw, 32px)', marginBottom: 14 }}>Apri il tuo account B2B</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 28 }}>Ti richiamiamo entro <strong>24 ore lavorative</strong> per attivare l'account con le condizioni giuste.</p>
              {['Nessun costo di attivazione', 'Nessun minimo d\'ordine obbligatorio', 'Cambio piano in qualsiasi momento', 'Disdetta senza penali'].map(text => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <CheckCircle size={16} color="var(--blue)" />
                  <span style={{ fontWeight: 500, fontSize: 14 }}>{text}</span>
                </div>
              ))}
            </div>
            {submitted ? (
              <div style={{ background: 'white', borderRadius: 20, border: '1.5px solid var(--border)', padding: 48, textAlign: 'center' }}>
                <div style={{ width: 60, height: 60, background: '#D1FAE5', borderRadius: '50%', margin: '0 auto 18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CheckCircle size={28} color="#10B981" />
                </div>
                <h3 style={{ fontSize: 20, marginBottom: 10 }}>Richiesta inviata!</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>Ti contatteremo entro 24 ore lavorative{selectedPlan ? ` per il piano ${selectedPlan}` : ''}.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ background: 'white', borderRadius: 20, border: '1.5px solid var(--border)', padding: 32, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {selectedPlan && <div style={{ background: 'var(--blue-light)', borderRadius: 10, padding: '10px 16px', fontSize: 13, color: 'var(--blue-dark)', fontWeight: 600 }}>Piano selezionato: {selectedPlan}</div>}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input className="form-input" placeholder="Ragione Sociale *" required value={form.company} onChange={set('company')} />
                  <input className="form-input" placeholder="Partita IVA *" required value={form.vat} onChange={set('vat')} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input className="form-input" placeholder="Nome e Cognome *" required value={form.name} onChange={set('name')} />
                  <input className="form-input" placeholder="Ruolo" value={form.role} onChange={set('role')} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input className="form-input" type="email" placeholder="Email aziendale *" required value={form.email} onChange={set('email')} />
                  <input className="form-input" type="tel" placeholder="Telefono *" required value={form.phone} onChange={set('phone')} />
                </div>
                <input className="form-input" placeholder="Stampanti in uso (es: Brother HL-L8260CDW, HP M452...)" value={form.printers} onChange={set('printers')} />
                <select className="form-input" value={form.monthlyVolume} onChange={set('monthlyVolume')}>
                  <option value="">Quante cartucce comprate al mese circa?</option>
                  <option value="1-5">1–5 cartucce/mese</option>
                  <option value="5-15">5–15 cartucce/mese</option>
                  <option value="15-40">15–40 cartucce/mese</option>
                  <option value="40+">Oltre 40 cartucce/mese</option>
                </select>
                <textarea className="form-input" placeholder="Note o esigenze particolari..." rows={3} value={form.notes} onChange={set('notes')} style={{ resize: 'vertical' }} />
                <button type="submit" disabled={loading} className="btn-primary" style={{ justifyContent: 'center', padding: '15px', fontSize: 15 }}>
                  {loading ? 'Invio...' : <><Send size={15} /> Invia richiesta — ti richiamiamo entro 24h</>}
                </button>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center' }}>Dati trattati ai sensi del GDPR. Vedi <a href="/privacy" style={{ color: 'var(--blue)' }}>Privacy Policy</a>.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
