'use client'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { Product } from '@/types'
import { useCart } from '@/context/CartContext'

const colorMap: Record<string, { bg: string; text: string; label: string }> = {
  nero:    { bg: '#1a1a1a', text: 'white',  label: 'Nero'    },
  ciano:   { bg: '#00AEEF', text: 'white',  label: 'Ciano'   },
  magenta: { bg: '#EC008C', text: 'white',  label: 'Magenta' },
  giallo:  { bg: '#F7E422', text: '#333',   label: 'Giallo'  },
  tamburo: { bg: '#4B5563', text: 'white',  label: 'Tamburo' },
}
const badgeColorMap: Record<string, string> = {
  'Best Seller':  'badge-blue', 'Più Venduto':  'badge-blue',
  'Alta Capacità':'badge-gold', 'Massima Resa': 'badge-gold',
}
interface Props { product: Product; compact?: boolean }

export default function ProductCard({ product, compact }: Props) {
  const { addItem } = useCart()
  const color = colorMap[product.color] || colorMap.nero
  const capacityLabel = product.capacity === 'xxl' ? 'XXL' : product.capacity === 'xl' ? 'XL' : 'STD'

  return (
    <div className="product-card" style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: color.bg, padding: compact ? '20px 18px 18px' : '24px 22px 22px', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
          <span style={{ background: 'rgba(255,255,255,0.18)', color: color.text, padding: '3px 9px', borderRadius: 6, fontSize: 11, fontWeight: 700 }}>{product.brand}</span>
          <span style={{ background: 'rgba(255,255,255,0.18)', color: color.text, padding: '3px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700 }}>{capacityLabel}</span>
        </div>
        <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 800, fontSize: compact ? 24 : 30, color: color.text, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 6 }}>
          {product.modelCode}
        </div>
        <div style={{ color: color.text, opacity: 0.65, fontSize: 13 }}>
          {color.label} · {product.pages.toLocaleString()} pag.
        </div>
        {!product.inStock && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ background: 'rgba(255,255,255,0.95)', color: '#374151', padding: '5px 14px', borderRadius: 8, fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em' }}>ESAURITO</span>
          </div>
        )}
      </div>
      <div style={{ padding: compact ? '16px 18px' : '20px 22px', flex: 1, display: 'flex', flexDirection: 'column', background: 'white' }}>
        {product.badge && (
          <span className={`badge ${badgeColorMap[product.badge] || 'badge-blue'}`} style={{ marginBottom: 10, alignSelf: 'flex-start' }}>{product.badge}</span>
        )}
        <Link href={`/prodotti/${product.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: compact ? 14 : 15, fontWeight: 700, marginBottom: 6, lineHeight: 1.3, color: 'var(--text)' }} className="hover:text-blue-600">{product.name}</h3>
        </Link>
        {!compact && (
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12, lineHeight: 1.5 }}>
            {product.compatiblePrinters.slice(0, 2).join(' · ')}{product.compatiblePrinters.length > 2 ? ` +${product.compatiblePrinters.length - 2} altri` : ''}
          </p>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 14 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: product.inStock ? '#10B981' : '#EF4444' }} />
          <span style={{ fontSize: 11, color: product.inStock ? '#065F46' : '#DC2626', fontWeight: 500 }}>{product.inStock ? 'Disponibile · Spedizione 24/48h' : 'Esaurito'}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
          <div>
            <span style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 22, fontWeight: 800, color: 'var(--ink)' }}>€{product.price.toFixed(2)}</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 3 }}>IVA incl.</span>
          </div>
          <button onClick={() => product.inStock && addItem(product)} disabled={!product.inStock}
            style={{ background: product.inStock ? 'var(--ink)' : 'var(--surface)', color: product.inStock ? 'white' : 'var(--text-muted)', border: 'none', borderRadius: 10, width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: product.inStock ? 'pointer' : 'not-allowed', transition: 'all 0.2s', flexShrink: 0 }}
            aria-label={`Aggiungi ${product.name} al carrello`}>
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
