'use client'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Lock, Building2, User } from 'lucide-react'
import type { CheckoutFormData } from '@/types'

const colorMap: Record<string, string> = {
  nero: '#1a1a1a', ciano: '#00AEEF', magenta: '#EC008C',
  giallo: '#F7E422', tamburo: '#4B5563',
}

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<CheckoutFormData>({
    email: '', firstName: '', lastName: '', company: '',
    vatNumber: '', address: '', city: '', zip: '',
    country: 'IT', phone: '', isB2B: false, notes: '',
  })

  const set = (field: keyof CheckoutFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, form }),
      })
      const { url } = await res.json()
      if (url) window.location.href = url
    } catch (err) {
      console.error(err)
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 24px' }}>
        <h2 style={{ marginBottom: 16 }}>Il carrello è vuoto</h2>
        <Link href="/prodotti" className="btn-primary">Sfoglia il catalogo</Link>
      </div>
    )
  }

  const shipping = totalPrice >= 80 ? 0 : 6.90
  const total = totalPrice + shipping

  return (
    <div style={{ background: 'var(--surface)', minHeight: '100vh', padding: '32px 0 64px' }}>
      <div className="container">
        <Link href="/carrello" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', textDecoration: 'none', marginBottom: 32, fontSize: 14 }}>
          <ArrowLeft size={16} /> Torna al carrello
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 32, alignItems: 'start' }}>
          {/* Form */}
          <div style={{ background: 'white', borderRadius: 20, border: '1.5px solid var(--border)', padding: 32 }}>
            <h1 style={{ fontSize: 26, marginBottom: 28 }}>Checkout</h1>

            <form onSubmit={handleSubmit}>
              {/* B2B toggle */}
              <div style={{
                display: 'flex', gap: 12, marginBottom: 28,
                border: '1.5px solid var(--border)', borderRadius: 12, overflow: 'hidden',
              }}>
                <button
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, isB2B: false }))}
                  style={{
                    flex: 1, padding: '12px 20px',
                    background: !form.isB2B ? 'var(--ink)' : 'white',
                    color: !form.isB2B ? 'white' : 'var(--text)',
                    border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    transition: 'all 0.2s',
                  }}
                >
                  <User size={16} /> Privato / B2C
                </button>
                <button
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, isB2B: true }))}
                  style={{
                    flex: 1, padding: '12px 20px',
                    background: form.isB2B ? 'var(--ink)' : 'white',
                    color: form.isB2B ? 'white' : 'var(--text)',
                    border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    transition: 'all 0.2s',
                  }}
                >
                  <Building2 size={16} /> Azienda / P.IVA
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <SectionLabel>Dati di contatto</SectionLabel>
                <input className="form-input" type="email" placeholder="Email *" required value={form.email} onChange={set('email')} />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input className="form-input" placeholder="Nome *" required value={form.firstName} onChange={set('firstName')} />
                  <input className="form-input" placeholder="Cognome *" required value={form.lastName} onChange={set('lastName')} />
                </div>
                <input className="form-input" type="tel" placeholder="Telefono *" required value={form.phone} onChange={set('phone')} />

                {form.isB2B && (
                  <>
                    <SectionLabel>Dati aziendali</SectionLabel>
                    <input className="form-input" placeholder="Ragione Sociale *" required={form.isB2B} value={form.company} onChange={set('company')} />
                    <input className="form-input" placeholder="Partita IVA *" required={form.isB2B} value={form.vatNumber} onChange={set('vatNumber')} />
                  </>
                )}

                <SectionLabel>Indirizzo di spedizione</SectionLabel>
                <input className="form-input" placeholder="Indirizzo *" required value={form.address} onChange={set('address')} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input className="form-input" placeholder="Città *" required value={form.city} onChange={set('city')} />
                  <input className="form-input" placeholder="CAP *" required value={form.zip} onChange={set('zip')} />
                </div>
                <select className="form-input" value={form.country} onChange={set('country')}>
                  <option value="IT">🇮🇹 Italia</option>
                  <option value="DE">🇩🇪 Germania</option>
                  <option value="FR">🇫🇷 Francia</option>
                  <option value="ES">🇪🇸 Spagna</option>
                </select>

                <SectionLabel>Note ordine (opzionale)</SectionLabel>
                <textarea
                  className="form-input"
                  placeholder="Note per la consegna, riferimenti ordine d'acquisto..."
                  rows={3}
                  value={form.notes}
                  onChange={set('notes')}
                  style={{ resize: 'vertical' }}
                />

                {/* Security note */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', background: 'var(--surface)', borderRadius: 10 }}>
                  <Lock size={14} color="var(--text-muted)" />
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    Pagamento sicuro via Stripe. Non conserviamo i dati della carta.
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', padding: '18px', fontSize: 17, marginTop: 8 }}
                >
                  {loading ? 'Reindirizzamento...' : `Paga €${total.toFixed(2)} in sicurezza`}
                </button>
              </div>
            </form>
          </div>

          {/* Order summary */}
          <div style={{ position: 'sticky', top: 100 }}>
            <div style={{ background: 'white', borderRadius: 20, border: '1.5px solid var(--border)', padding: 28, marginBottom: 16 }}>
              <h3 style={{ fontSize: 18, marginBottom: 20 }}>Riepilogo ordine</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
                {items.map((item) => (
                  <div key={item.product.id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 8,
                      background: colorMap[item.product.color],
                      flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <span style={{ fontSize: 9, color: 'white', fontWeight: 700, textTransform: 'uppercase' }}>
                        {item.product.color.slice(0, 2).toUpperCase()}
                      </span>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontWeight: 600, fontSize: 13, lineHeight: 1.3 }}>{item.product.name}</p>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>x{item.quantity}</p>
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 14, flexShrink: 0 }}>
                      €{(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1.5px solid var(--border)', paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Subtotale</span>
                  <span>€{totalPrice.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Spedizione</span>
                  <span style={{ color: shipping === 0 ? '#10B981' : 'inherit' }}>
                    {shipping === 0 ? 'Gratuita' : `€${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 10, borderTop: '1px solid var(--border)', fontWeight: 700, fontSize: 18 }}>
                  <span>Totale</span>
                  <span>€{total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Payment methods */}
            <div style={{ background: 'var(--surface)', borderRadius: 14, padding: 18, fontSize: 13, color: 'var(--text-muted)', textAlign: 'center' }}>
              💳 Visa · Mastercard · PayPal · Bonifico (B2B)
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginTop: 8 }}>
      {children}
    </p>
  )
}
