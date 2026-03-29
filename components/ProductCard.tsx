'use client'
import Link from 'next/link'
import Image from 'next/image'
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
      <div style={{ background: color.bg, padding: compact ? '14px 14px 0' : '18px 18px 0', position: 'relative', minHeight: compact ? 130 : 150, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, position: 'relative', zIndex: 2 }}>
          <span style={{ background: 'rgba(255,255,255,0.18)', color: color.text, padding: '3px 9px', borderRadius: 6, fontSize: 11, fontWeight: 700 }}>{product.brand}</span>
          <span style={{ background: 'rgba(255,255,255,0.18)', color: color.text, padding: '3px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700 }}>{capacityLabel}</span>
        </div>
        {product.image ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', flex: 1, position: 'relative', zIndex: 2, marginBottom: -20 }}>
            <div style={{ width: compact ? 80 : 96, height: compact ? 90 : 110, position: 'relative', filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.4))' }}>
              <Image src={product.image} alt={product.name} fill style={{ objectFit: 'contain' }} sizes="96px" />
            </div>
          </div>
        ) : (
          <div style={{ paddingBottom: 12, position: 'relative', zIndex: 2 }}>
            <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 800, fontSize: compact ? 20 : 24, color: color.text, letterSpacing: '-0.02em' }}>{product.modelCode}</div>
          </div>
        )}
        {!product.inStock && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 3 }}>
            <span style={{ background: 'rgba(255,255,255,0.95)', color: '#374151', padding: '5px 14px', borderRadius: 8, fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em' }}>ESAURITO</span>
          </div>
        )}
      </div>
      <div style={{ padding: compact ? '26px 14px 14px' : '28px 18px 18px', flex: 1, display: 'flex', flexDirection: 'column', background: 'white' }}>
        {product.image && (
          <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{product.modelCode} · {color.label}</p>
        )}
        {product.badge && (
          <span className={`badge ${badgeColorMap[product.badge] || 'badge-blue'}`} style={{ marginBottom: 8, alignSelf: 'flex-start' }}>{product.badge}</span>
        )}
        <Link href={`/prodotti/${product.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: compact ? 13 : 14, fontWeight: 700, marginBottom: 4, lineHeight: 1.3, color: 'var(--text)' }} className="hover:text-blue-600">{product.name}</h3>
        </Link>
        <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>{product.pages.toLocaleString()} pagine</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 12 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: product.inStock ? '#10B981' : '#EF4444' }} />
          <span style={{ fontSize: 11, color: product.inStock ? '#065F46' : '#DC2626', fontWeight: 500 }}>{product.inStock ? 'Disponibile · 24/48h' : 'Esaurito'}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
          <div>
            <span style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 20, fontWeight: 800, color: 'var(--ink)' }}>€{product.price.toFixed(2)}</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 3 }}>IVA incl.</span>
          </div>
          <button onClick={() => product.inStock && addItem(product)} disabled={!product.inStock}
            style={{ background: product.inStock ? 'var(--ink)' : 'var(--surface)', color: product.inStock ? 'white' : 'var(--text-muted)', border: 'none', borderRadius: 10, width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: product.inStock ? 'pointer' : 'not-allowed', transition: 'all 0.2s', flexShrink: 0 }}
            aria-label={`Aggiungi ${product.name} al carrello`}>
            <ShoppingCart size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
