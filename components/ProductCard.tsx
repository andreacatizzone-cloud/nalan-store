'use client'
import Link from 'next/link'
import { ShoppingCart, Zap, CheckCircle } from 'lucide-react'
import { Product } from '@/types'
import { useCart } from '@/context/CartContext'

const colorMap: Record<string, { bg: string; text: string; label: string }> = {
  nero: { bg: '#1a1a1a', text: 'white', label: 'Nero' },
  ciano: { bg: '#00AEEF', text: 'white', label: 'Ciano' },
  magenta: { bg: '#EC008C', text: 'white', label: 'Magenta' },
  giallo: { bg: '#F7E422', text: '#333', label: 'Giallo' },
  tamburo: { bg: '#4B5563', text: 'white', label: 'Tamburo' },
}

const badgeColorMap: Record<string, string> = {
  'Best Seller': 'badge-blue',
  'Più Venduto': 'badge-blue',
  'Alta Capacità': 'badge-gold',
  'Massima Resa': 'badge-gold',
}

interface Props {
  product: Product
  compact?: boolean
}

export default function ProductCard({ product, compact }: Props) {
  const { addItem } = useCart()
  const color = colorMap[product.color] || colorMap.nero
  const capacityLabel = product.capacity === 'xxl' ? 'XXL' : product.capacity === 'xl' ? 'XL' : 'STD'

  return (
    <div className="product-card" style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Color stripe header */}
      <div style={{
        background: color.bg,
        padding: compact ? '20px 20px 16px' : '24px 24px 20px',
        position: 'relative',
      }}>
        {/* Brand pill */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{
            background: 'rgba(255,255,255,0.15)',
            color: color.text,
            padding: '4px 10px',
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.06em',
          }}>
            {product.brand}
          </span>
          <span style={{
            background: 'rgba(255,255,255,0.15)',
            color: color.text,
            padding: '4px 8px',
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 700,
          }}>
            {capacityLabel}
          </span>
        </div>

        {/* Model code big */}
        <div style={{
          fontFamily: 'Bricolage Grotesque, sans-serif',
          fontWeight: 800,
          fontSize: compact ? 22 : 26,
          color: color.text,
          letterSpacing: '-0.02em',
          marginBottom: 4,
          lineHeight: 1,
        }}>
          {product.modelCode}
        </div>
        <div style={{ color: color.text, opacity: 0.7, fontSize: 13, fontWeight: 500 }}>
          {color.label} · {product.pages.toLocaleString()} pag.
        </div>

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div style={{
            position: 'absolute', inset: 0,
            background: 'rgba(0,0,0,0.45)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            borderRadius: 'inherit',
          }}>
            <span style={{
              background: 'rgba(255,255,255,0.95)',
              color: '#374151',
              padding: '6px 14px',
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 12,
              letterSpacing: '0.05em',
            }}>
              ESAURITO
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: compact ? '16px' : '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Badge */}
        {product.badge && (
          <span className={`badge ${badgeColorMap[product.badge] || 'badge-blue'}`} style={{ marginBottom: 10, alignSelf: 'flex-start' }}>
            {product.badge}
          </span>
        )}

        <Link href={`/prodotti/${product.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3 style={{
            fontFamily: 'Bricolage Grotesque, sans-serif',
            fontSize: compact ? 15 : 16,
            fontWeight: 700,
            marginBottom: 6,
            lineHeight: 1.3,
            color: 'var(--text)',
            transition: 'color 0.15s',
          }}
          className="hover:text-blue-600">
            {product.name}
          </h3>
        </Link>

        {/* Compatible printers */}
        {!compact && (
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 14, lineHeight: 1.5 }}>
            {product.compatiblePrinters.slice(0, 2).join(' · ')}
            {product.compatiblePrinters.length > 2 && ` +${product.compatiblePrinters.length - 2} altri`}
          </p>
        )}

        {/* Stock indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
          {product.inStock ? (
            <>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#10B981' }} />
              <span style={{ fontSize: 12, color: '#065F46', fontWeight: 500 }}>
                Disponibile · Spedizione 24/48h
              </span>
            </>
          ) : (
            <>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#EF4444' }} />
              <span style={{ fontSize: 12, color: '#DC2626', fontWeight: 500 }}>Esaurito</span>
            </>
          )}
        </div>

        {/* Price + CTA */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
          <div>
            {product.oldPrice && (
              <span style={{ fontSize: 12, color: 'var(--text-muted)', textDecoration: 'line-through', display: 'block' }}>
                €{product.oldPrice.toFixed(2)}
              </span>
            )}
            <span style={{
              fontFamily: 'Bricolage Grotesque, sans-serif',
              fontSize: 22, fontWeight: 800,
              color: 'var(--ink)',
            }}>
              €{product.price.toFixed(2)}
            </span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 4 }}>IVA incl.</span>
          </div>

          <button
            onClick={() => product.inStock && addItem(product)}
            disabled={!product.inStock}
            style={{
              background: product.inStock ? 'var(--ink)' : 'var(--surface)',
              color: product.inStock ? 'white' : 'var(--text-muted)',
              border: 'none',
              borderRadius: 10,
              width: 42, height: 42,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: product.inStock ? 'pointer' : 'not-allowed',
              transition: 'all 0.2s',
              flexShrink: 0,
            }}
            className={product.inStock ? 'hover:bg-blue-600' : ''}
            aria-label={`Aggiungi ${product.name} al carrello`}
          >
            <ShoppingCart size={17} />
          </button>
        </div>
      </div>
    </div>
  )
}
