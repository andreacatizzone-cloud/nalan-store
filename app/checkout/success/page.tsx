'use client'
import { useEffect } from 'react'
import Link from 'next/link'
import { CheckCircle, ArrowRight, Package } from 'lucide-react'
import { useCart } from '@/context/CartContext'

export default function SuccessPage() {
  const { clearCart } = useCart()

  useEffect(() => { clearCart() }, [])

  return (
    <div style={{
      minHeight: '70vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: 24, background: 'var(--surface)',
    }}>
      <div style={{
        background: 'white', borderRadius: 24,
        border: '1.5px solid var(--border)',
        padding: '56px 48px',
        maxWidth: 520, width: '100%',
        textAlign: 'center',
      }}>
        <div style={{
          width: 72, height: 72, background: '#D1FAE5',
          borderRadius: '50%', margin: '0 auto 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <CheckCircle size={36} color="#10B981" />
        </div>

        <h1 style={{ fontSize: 30, marginBottom: 12 }}>Ordine confermato!</h1>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 32, fontSize: 16 }}>
          Grazie per il tuo acquisto. Riceverai una email di conferma a breve
          con tutti i dettagli dell'ordine e il tracking della spedizione.
        </p>

        <div style={{
          background: 'var(--surface)', borderRadius: 14,
          padding: 20, marginBottom: 32, textAlign: 'left',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <Package size={18} color="var(--blue)" />
            <p style={{ fontWeight: 700 }}>Cosa succede ora?</p>
          </div>
          {[
            'Ricevi email di conferma con riepilogo ordine',
            'L\'ordine viene preparato e spedito entro 24h',
            'Ricevi email con numero di tracking',
            'Consegna in 24/48h lavorativi',
          ].map((step, i) => (
            <div key={step} style={{ display: 'flex', gap: 12, padding: '8px 0', borderBottom: i < 3 ? '1px solid var(--border)' : 'none' }}>
              <span style={{
                width: 22, height: 22, background: 'var(--blue)', color: 'white',
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 1,
              }}>
                {i + 1}
              </span>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{step}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/prodotti" className="btn-primary">
            Continua lo shopping <ArrowRight size={16} />
          </Link>
          <Link href="/" className="btn-secondary">
            Torna alla home
          </Link>
        </div>
      </div>
    </div>
  )
}
