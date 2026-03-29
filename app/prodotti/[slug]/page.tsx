import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CheckCircle, Truck, Shield, RotateCcw, Printer } from 'lucide-react'
import { getProductBySlug, getProductsBySeries } from '@/data/products'
import AddToCartButton from '@/components/AddToCartButton'
import ProductCard from '@/components/ProductCard'
import type { Metadata } from 'next'

const colorMap: Record<string, { bg: string; text: string; label: string }> = {
  nero: { bg: '#1a1a1a', text: 'white', label: 'Nero' },
  ciano: { bg: '#00AEEF', text: 'white', label: 'Ciano' },
  magenta: { bg: '#EC008C', text: 'white', label: 'Magenta' },
  giallo: { bg: '#F7E422', text: '#333', label: 'Giallo' },
  tamburo: { bg: '#4B5563', text: 'white', label: 'Tamburo' },
}

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug(params.slug)
  if (!product) return {}
  return {
    title: `${product.name} | Toner Originale ${product.brand}`,
    description: `${product.name} originale. ${product.pages.toLocaleString()} pagine. ${product.description} Spedizione 24/48h.`,
  }
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const related = getProductsBySeries(product.series)
    .filter((p) => p.id !== product.id)
    .slice(0, 4)

  const color = colorMap[product.color] || colorMap.nero
  const capacityLabel = { xxl: 'Altissima Capacità (XXL)', xl: 'Alta Capacità (XL)', standard: 'Capacità Standard' }[product.capacity]

  return (
    <div style={{ background: 'var(--surface)', minHeight: '100vh' }}>
      <div className="container" style={{ paddingTop: 32, paddingBottom: 64 }}>
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 32, fontSize: 14, color: 'var(--text-muted)' }}>
          <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <Link href="/prodotti" style={{ color: 'inherit', textDecoration: 'none' }}>Prodotti</Link>
          <span>/</span>
          <span style={{ color: 'var(--text)', fontWeight: 500 }}>{product.name}</span>
        </div>

        {/* Main grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.2fr)',
          gap: 40,
          alignItems: 'start',
        }}>
          {/* Left: Visual card */}
          <div>
            <div style={{
              background: color.bg,
              borderRadius: 24,
              padding: 48,
              minHeight: 400,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* BG decoration */}
              <div style={{
                position: 'absolute', bottom: -60, right: -60,
                width: 250, height: 250,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.05)',
              }} />
              <div style={{
                position: 'absolute', top: -30, left: -30,
                width: 160, height: 160,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.04)',
              }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{
                  background: 'rgba(255,255,255,0.15)', color: color.text,
                  padding: '6px 14px', borderRadius: 8,
                  fontSize: 13, fontWeight: 700,
                }}>
                  {product.brand}
                </span>
                <span style={{
                  background: 'rgba(255,255,255,0.15)', color: color.text,
                  padding: '6px 12px', borderRadius: 8,
                  fontSize: 12, fontWeight: 700,
                }}>
                  {product.capacity.toUpperCase()}
                </span>
              </div>

              <div>
                <div style={{
                  fontFamily: 'Bricolage Grotesque, sans-serif',
                  fontWeight: 800, fontSize: 52,
                  color: color.text, lineHeight: 1,
                  marginBottom: 12, letterSpacing: '-0.03em',
                }}>
                  {product.modelCode}
                </div>
                <div style={{ color: color.text, opacity: 0.7, fontSize: 18 }}>
                  {color.label}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 16 }}>
                <div style={{
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: 12, padding: '12px 18px',
                  flex: 1,
                }}>
                  <div style={{ color: color.text, opacity: 0.6, fontSize: 11, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Pagine</div>
                  <div style={{ color: color.text, fontWeight: 800, fontSize: 22, fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                    {product.pages.toLocaleString()}
                  </div>
                </div>
                <div style={{
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: 12, padding: '12px 18px',
                  flex: 1,
                }}>
                  <div style={{ color: color.text, opacity: 0.6, fontSize: 11, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Costo/pag.</div>
                  <div style={{ color: color.text, fontWeight: 800, fontSize: 22, fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                    {product.inStock ? `€${(product.price / product.pages * 100).toFixed(1)}` : '—'}
                    <span style={{ fontSize: 12, fontWeight: 400, marginLeft: 2 }}>ct</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Guarantees */}
            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { icon: Shield, text: 'Prodotto 100% originale con garanzia del produttore' },
                { icon: Truck, text: 'Spedizione 24/48h in Italia. Gratis sopra €80' },
                { icon: RotateCcw, text: 'Reso gratuito entro 30 giorni' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
                  <Icon size={16} color="var(--blue)" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Info + CTA */}
          <div>
            <div style={{
              background: 'white',
              borderRadius: 20,
              border: '1.5px solid var(--border)',
              padding: 32,
            }}>
              {/* Brand + badge */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                <span className="badge badge-blue">{product.brand}</span>
                {product.badge && <span className="badge badge-gold">{product.badge}</span>}
                {!product.inStock && <span className="badge badge-red">Esaurito</span>}
              </div>

              <h1 style={{ fontSize: 28, marginBottom: 8, lineHeight: 1.2 }}>{product.name}</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>
                {product.description}
              </p>

              {/* Specs table */}
              <div style={{
                background: 'var(--surface)',
                borderRadius: 14, padding: 20,
                marginBottom: 24,
                display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12,
              }}>
                {[
                  { label: 'Codice', value: product.modelCode },
                  { label: 'Capacità', value: capacityLabel },
                  { label: 'Colore', value: color.label },
                  { label: 'Resa pagine', value: `${product.pages.toLocaleString()} pag.` },
                  { label: 'Condizione', value: '100% Originale' },
                  { label: 'ASIN Amazon', value: product.asin },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 2 }}>
                      {label}
                    </p>
                    <p style={{ fontWeight: 600, fontSize: 14 }}>{value}</p>
                  </div>
                ))}
              </div>

              {/* Price */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                  <span style={{
                    fontFamily: 'Bricolage Grotesque, sans-serif',
                    fontSize: 40, fontWeight: 800, color: 'var(--ink)',
                  }}>
                    €{product.price.toFixed(2)}
                  </span>
                  <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>IVA inclusa</span>
                </div>
                {product.inStock && (
                  <p style={{ fontSize: 13, color: '#065F46', marginTop: 4 }}>
                    ✓ Disponibile · Spedizione stimata entro 24/48h
                  </p>
                )}
              </div>

              <AddToCartButton product={product} />
            </div>

            {/* Compatible printers */}
            <div style={{
              background: 'white',
              borderRadius: 20,
              border: '1.5px solid var(--border)',
              padding: 28,
              marginTop: 20,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <Printer size={18} color="var(--blue)" />
                <h3 style={{ fontSize: 16 }}>Stampanti compatibili</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {product.compatiblePrinters.map((printer) => (
                  <div key={printer} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 14px',
                    background: 'var(--surface)',
                    borderRadius: 10,
                    fontSize: 14,
                  }}>
                    <CheckCircle size={15} color="var(--blue)" />
                    {printer}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div style={{ marginTop: 64 }}>
            <h2 style={{ fontSize: 28, marginBottom: 24 }}>
              Altri prodotti della serie {product.series}
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: 16,
            }}>
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
