'use client'
import { useState } from 'react'
import { ShoppingCart, Check, Minus, Plus } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import type { Product } from '@/types'

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    if (!product.inStock) return
    addItem(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Qty selector */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <label style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-muted)' }}>Quantità:</label>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          border: '1.5px solid var(--border)', borderRadius: 10,
          padding: '6px 12px', background: 'var(--surface)',
        }}>
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'var(--text-muted)' }}
          >
            <Minus size={16} />
          </button>
          <span style={{ fontWeight: 700, fontSize: 16, minWidth: 24, textAlign: 'center' }}>{qty}</span>
          <button
            onClick={() => setQty(qty + 1)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'var(--text-muted)' }}
          >
            <Plus size={16} />
          </button>
        </div>
        {qty > 1 && (
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--blue)' }}>
            = €{(product.price * qty).toFixed(2)}
          </span>
        )}
      </div>

      {/* Add to cart btn */}
      <button
        onClick={handleAdd}
        disabled={!product.inStock}
        style={{
          background: added ? '#10B981' : product.inStock ? 'var(--ink)' : 'var(--surface)',
          color: product.inStock ? 'white' : 'var(--text-muted)',
          border: 'none', borderRadius: 12,
          padding: '16px 24px',
          fontFamily: 'DM Sans, sans-serif',
          fontWeight: 700, fontSize: 16,
          cursor: product.inStock ? 'pointer' : 'not-allowed',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          transition: 'all 0.3s ease',
          width: '100%',
        }}
      >
        {added ? (
          <><Check size={20} /> Aggiunto al carrello!</>
        ) : product.inStock ? (
          <><ShoppingCart size={20} /> Aggiungi al carrello</>
        ) : (
          'Prodotto esaurito'
        )}
      </button>

      {product.inStock && (
        <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
          Spedizione stimata: <strong>domani entro le 18:00</strong> se ordini entro le 14:00
        </p>
      )}
    </div>
  )
}
