'use client'
import Link from 'next/link'
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react'
import { useCart } from '@/context/CartContext'

const colorMap: Record<string, string> = {
  nero: '#1a1a1a', ciano: '#00AEEF', magenta: '#EC008C',
  giallo: '#F7E422', tamburo: '#4B5563',
}

export default function CartPage() {
  const { items, removeItem, updateQty, totalPrice } = useCart()
  const shipping = totalPrice >= 80 ? 0 : 6.90
  const total = totalPrice + shipping

  if (items.length === 0) {
    return (
      <div style={{
        minHeight: '60vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        background: 'var(--surface)', padding: 40,
      }}>
        <ShoppingBag size={56} color="var(--border)" style={{ marginBottom: 20 }} />
        <h2 style={{ fontSize: 24, marginBottom: 10 }}>Il carrello è vuoto</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 28 }}>Aggiungi qualche prodotto per iniziare</p>
        <Link href="/prodotti" className="btn-primary">
          Sfoglia il catalogo <ArrowRight size={16} />
        </Link>
      </div>
    )
  }

  return (
    <div style={{ background: 'var(--surface)', minHeight: '100vh', padding: '40px 0 64px' }}>
      <div className="container">
        <h1 style={{ fontSize: 'clamp(24px, 4vw, 36px)', marginBottom: 32 }}>
          Il tuo carrello ({items.length} {items.length === 1 ? 'prodotto' : 'prodotti'})
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 28, alignItems: 'start' }}>
          {/* Items list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {items.map((item) => (
              <div key={item.product.id} style={{
                background: 'white', borderRadius: 16,
                border: '1.5px solid var(--border)',
                padding: 20,
                display: 'flex', gap: 20, alignItems: 'center',
              }}>
                {/* Color block */}
                <div style={{
                  width: 64, height: 64, borderRadius: 14,
                  background: colorMap[item.product.color],
                  flexShrink: 0,
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', gap: 2,
                }}>
                  <span style={{ color: 'white', fontWeight: 800, fontSize: 10, letterSpacing: '-0.3px', textTransform: 'uppercase', textAlign: 'center', lineHeight: 1.2 }}>
                    {item.product.modelCode.split(' ')[0]}
                  </span>
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Link href={`/prodotti/${item.product.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4, lineHeight: 1.3 }}>
                      {item.product.name}
                    </h3>
                  </Link>
                  <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
                    {item.product.brand} · {item.product.pages.toLocaleString()} pagine · {item.product.capacity.toUpperCase()}
                  </p>
                </div>

                {/* Qty */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  border: '1.5px solid var(--border)', borderRadius: 10,
                  padding: '6px 12px', background: 'var(--surface)',
                }}>
                  <button
                    onClick={() => updateQty(item.product.id, item.quantity - 1)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'var(--text-muted)' }}
                  >
                    <Minus size={15} />
                  </button>
                  <span style={{ fontWeight: 700, fontSize: 15, minWidth: 24, textAlign: 'center' }}>
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQty(item.product.id, item.quantity + 1)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'var(--text-muted)' }}
                  >
                    <Plus size={15} />
                  </button>
                </div>

                {/* Price */}
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 20, fontWeight: 800 }}>
                    €{(item.product.price * item.quantity).toFixed(2)}
                  </div>
                  {item.quantity > 1 && (
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      €{item.product.price.toFixed(2)} cad.
                    </div>
                  )}
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeItem(item.product.id)}
                  style={{
                    background: '#FEE2E2', border: 'none',
                    borderRadius: 8, width: 36, height: 36,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', color: '#DC2626', flexShrink: 0,
                  }}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}

            <Link href="/prodotti" style={{
              display: 'flex', alignItems: 'center', gap: 8,
              color: 'var(--blue)', fontWeight: 600, fontSize: 14,
              textDecoration: 'none', padding: '12px 0',
            }}>
              + Aggiungi altri prodotti
            </Link>
          </div>

          {/* Summary */}
          <div style={{ position: 'sticky', top: 100 }}>
            <div style={{
              background: 'white', borderRadius: 20,
              border: '1.5px solid var(--border)', padding: 28,
            }}>
              <h3 style={{ fontSize: 20, marginBottom: 24 }}>Riepilogo</h3>

              {totalPrice < 80 && (
                <div style={{
                  background: 'var(--blue-light)', borderRadius: 12,
                  padding: '12px 16px', marginBottom: 20,
                  fontSize: 13, color: 'var(--blue-dark)',
                }}>
                  <strong>Aggiungi €{(80 - totalPrice).toFixed(2)}</strong> per la spedizione gratuita! 🎉
                  <div style={{ background: 'var(--border)', borderRadius: 100, height: 4, marginTop: 8 }}>
                    <div style={{
                      background: 'var(--blue)', height: 4, borderRadius: 100,
                      width: `${Math.min(100, (totalPrice / 80) * 100)}%`,
                      transition: 'width 0.3s',
                    }} />
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
                <Row label="Subtotale" value={`€${totalPrice.toFixed(2)}`} />
                <Row
                  label="Spedizione"
                  value={shipping === 0 ? 'Gratuita ✓' : `€${shipping.toFixed(2)}`}
                  green={shipping === 0}
                />
                <Row label="IVA" value="Inclusa" />
              </div>

              <div style={{
                display: 'flex', justifyContent: 'space-between',
                paddingTop: 16, borderTop: '2px solid var(--border)',
                marginBottom: 24,
              }}>
                <span style={{ fontWeight: 700, fontSize: 18 }}>Totale</span>
                <span style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 800, fontSize: 24 }}>
                  €{total.toFixed(2)}
                </span>
              </div>

              <Link href="/checkout">
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: 16 }}>
                  Procedi al Checkout <ArrowRight size={18} />
                </button>
              </Link>

              <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {['🔒 Pagamento sicuro con Stripe', '📦 Spedizione 24/48h lavorativi', '🔄 Reso entro 30 giorni'].map(t => (
                  <p key={t} style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>{t}</p>
                ))}
              </div>
            </div>

            {/* B2B hint */}
            <div style={{
              background: 'var(--ink)', borderRadius: 16, padding: 20,
              marginTop: 16, textAlign: 'center',
            }}>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, marginBottom: 8 }}>
                Acquisti regolarmente per la tua azienda?
              </p>
              <Link href="/b2b" style={{
                color: '#5B8EFF', fontWeight: 700, fontSize: 14,
                textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              }}>
                Apri account B2B e risparmia fino al 25% <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value, green }: { label: string; value: string; green?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
      <span style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span style={{ fontWeight: 600, color: green ? '#10B981' : 'inherit' }}>{value}</span>
    </div>
  )
}
