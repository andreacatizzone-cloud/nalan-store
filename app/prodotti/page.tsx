import { Suspense } from 'react'
import ProdottiContent from './ProdottiContent'

export const metadata = {
  title: 'Catalogo Toner Originali HP e Brother',
  description: 'Scopri il catalogo completo di toner originali HP e Brother. Filtra per brand, colore, serie. Spedizione 24/48h.',
}

export default function ProdottiPage() {
  return (
    <Suspense fallback={
      <div style={{ background: 'var(--surface)', minHeight: '100vh' }}>
        <div style={{ background: 'var(--ink)', padding: '40px 0' }}>
          <div className="container">
            <div className="skeleton" style={{ height: 42, width: 340, marginBottom: 8 }} />
            <div className="skeleton" style={{ height: 20, width: 240 }} />
          </div>
        </div>
        <div className="container" style={{ padding: '32px 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, marginTop: 60 }}>
            {[...Array(8)].map((_, i) => (
              <div key={i} style={{ borderRadius: 20, overflow: 'hidden', border: '1.5px solid var(--border)' }}>
                <div className="skeleton" style={{ height: 140 }} />
                <div style={{ padding: 20 }}>
                  <div className="skeleton" style={{ height: 20, marginBottom: 10 }} />
                  <div className="skeleton" style={{ height: 14, width: '60%' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    }>
      <ProdottiContent />
    </Suspense>
  )
}
