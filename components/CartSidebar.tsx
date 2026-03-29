'use client'
import Link from 'next/link'
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '@/context/CartContext'

const colorMap: Record<string, string> = {
  nero: '#1a1a1a',
  ciano: '#00AEEF',
  magenta: '#EC008C',
  giallo: '#F7E422',
  tamburo: '#4B5563',
}

export default function CartSidebar() {
  const { items, removeItem, updateQty, totalPrice, totalItems, isOpen, setIsOpen } = useCart()

  return (
    <>
      {/* Overlay */}
      <div
        className={`cart-overlay ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          {/* Header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '20px 24px',
            borderBottom: '1.5px solid var(--border)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <ShoppingBag size={20} />
              <span style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 700, fontSize: 18 }}>
                Carrello
              </span>
              {totalItems > 0 && (
                <span style={{
                  background: 'var(--blue)', color: 'white',
                  borderRadius: 20, padding: '2px 8px', fontSize: 12, fontWeight: 700,
                }}>
                  {totalItems}
                </span>
              )}
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'var(--surface)', border: 'none',
                borderRadius: 8, width: 36, height: 36,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Items */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
            {items.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 0' }}>
                <ShoppingBag size={48} color="var(--border)" style={{ margin: '0 auto 16px' }} />
                <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>
                  Il carrello è vuoto
                </p>
                <button
                  onClick={() => setIsOpen(false)}
                  className="btn-primary"
                  style={{ marginTop: 20, textDecoration: 'none' }}
                >
                  Sfoglia il catalogo
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    style={{
                      display: 'flex', gap: 14,
                      padding: 14,
                      background: 'var(--surface)',
                      borderRadius: 12,
                    }}
                  >
                    {/* Color indicator */}
                    <div style={{
                      width: 48, height: 48, borderRadius: 10,
                      background: colorMap[item.product.color] || '#ccc',
                      flexShrink: 0, display: 'flex', alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <span style={{ fontSize: 10, color: 'white', fontWeight: 700, textTransform: 'uppercase' }}>
                        {item.product.color === 'tamburo' ? 'DR' : item.product.color.slice(0,2).toUpperCase()}
                      </span>
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 2, lineHeight: 1.3 }}>
                        {item.product.name}
                      </p>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>
                        {item.product.brand} · {item.product.pages.toLocaleString()} pag.
                      </p>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        {/* Qty control */}
                        <div style={{
                          display: 'flex', alignItems: 'center', gap: 8,
                          background: 'white', border: '1.5px solid var(--border)',
                          borderRadius: 8, padding: '2px 8px',
                        }}>
                          <button
                            onClick={() => updateQty(item.product.id, item.quantity - 1)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex' }}
                          >
                            <Minus size={14} />
                          </button>
                          <span style={{ fontSize: 14, fontWeight: 600, minWidth: 20, textAlign: 'center' }}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQty(item.product.id, item.quantity + 1)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex' }}
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span style={{ fontWeight: 700, fontSize: 15 }}>
                            €{(item.product.price * item.quantity).toFixed(2)}
                          </span>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444', display: 'flex' }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div style={{
              padding: '20px 24px',
              borderTop: '1.5px solid var(--border)',
              background: 'white',
            }}>
              {/* Shipping notice */}
              {totalPrice < 80 && (
                <div style={{
                  background: 'var(--blue-light)', borderRadius: 10,
                  padding: '10px 14px', marginBottom: 16,
                  fontSize: 13, color: 'var(--blue-dark)',
                }}>
                  Aggiungi <strong>€{(80 - totalPrice).toFixed(2)}</strong> per la spedizione gratuita 🎉
                </div>
              )}
              {totalPrice >= 80 && (
                <div style={{
                  background: '#D1FAE5', borderRadius: 10,
                  padding: '10px 14px', marginBottom: 16,
                  fontSize: 13, color: '#065F46', fontWeight: 600,
                }}>
                  ✓ Spedizione gratuita inclusa!
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <span style={{ color: 'var(--text-muted)' }}>Subtotale</span>
                <span style={{ fontWeight: 700, fontSize: 18 }}>€{totalPrice.toFixed(2)}</span>
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
                IVA inclusa · Spedizione calcolata al checkout
              </p>

              <Link href="/checkout" onClick={() => setIsOpen(false)}>
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Procedi al Checkout <ArrowRight size={16} />
                </button>
              </Link>
              <Link href="/carrello" onClick={() => setIsOpen(false)}>
                <button className="btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>
                  Vedi Carrello
                </button>
              </Link>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
