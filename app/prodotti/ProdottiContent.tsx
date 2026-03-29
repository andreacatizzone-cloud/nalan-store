'use client'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Filter, X } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import { products } from '@/data/products'
import type { Product } from '@/types'

const brands = ['Tutti', 'HP', 'Brother']
const colors = ['Tutti', 'nero', 'ciano', 'magenta', 'giallo', 'tamburo']
const series = ['Tutti', '59', '26', '30', '201', '410', '415', 'TN247', 'TN326', 'TN423', 'TN3600', 'DR3600']
const sortOptions = [
  { value: 'default', label: 'Predefinito' },
  { value: 'price-asc', label: 'Prezzo crescente' },
  { value: 'price-desc', label: 'Prezzo decrescente' },
  { value: 'pages-desc', label: 'Più pagine' },
]

const colorLabels: Record<string, string> = {
  nero: 'Nero', ciano: 'Ciano', magenta: 'Magenta', giallo: 'Giallo', tamburo: 'Tamburo',
}
const colorDots: Record<string, string> = {
  nero: '#1a1a1a', ciano: '#00AEEF', magenta: '#EC008C', giallo: '#F7E422', tamburo: '#4B5563',
}

export default function ProdottiContent() {
  const searchParams = useSearchParams()
  const [brand, setBrand] = useState(searchParams.get('brand') || 'Tutti')
  const [color, setColor] = useState('Tutti')
  const [serie, setSerie] = useState('Tutti')
  const [sort, setSort] = useState('default')
  const [onlyStock, setOnlyStock] = useState(false)
  const [search, setSearch] = useState(searchParams.get('stampante') || '')
  const [mobileFilter, setMobileFilter] = useState(false)

  let filtered: Product[] = products

  if (searchParams.get('tipo') === 'tamburo') {
    filtered = filtered.filter((p) => p.color === 'tamburo')
  }

  if (search) {
    filtered = filtered.filter((p) =>
      p.compatiblePrinters.some((m) => m.toLowerCase().includes(search.toLowerCase())) ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.modelCode.toLowerCase().includes(search.toLowerCase())
    )
  }
  if (brand !== 'Tutti') filtered = filtered.filter((p) => p.brand === brand)
  if (color !== 'Tutti') filtered = filtered.filter((p) => p.color === color)
  if (serie !== 'Tutti') filtered = filtered.filter((p) => p.series === serie)
  if (onlyStock) filtered = filtered.filter((p) => p.inStock)

  if (sort === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price)
  if (sort === 'pages-desc') filtered = [...filtered].sort((a, b) => b.pages - a.pages)

  const activeFilters = [
    brand !== 'Tutti' && `Brand: ${brand}`,
    color !== 'Tutti' && `Colore: ${colorLabels[color]}`,
    serie !== 'Tutti' && `Serie: ${serie}`,
    onlyStock && 'Solo disponibili',
    search && `Stampante: ${search}`,
  ].filter(Boolean) as string[]

  const FiltersPanel = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* Brand */}
      <div>
        <p style={{ fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12, color: 'var(--text-muted)' }}>
          Brand
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {brands.map((b) => (
            <button
              key={b}
              onClick={() => setBrand(b)}
              style={{
                padding: '9px 14px', borderRadius: 8,
                border: brand === b ? '2px solid var(--blue)' : '1.5px solid var(--border)',
                background: brand === b ? 'var(--blue-light)' : 'white',
                color: brand === b ? 'var(--blue-dark)' : 'var(--text)',
                fontWeight: brand === b ? 700 : 500,
                fontSize: 14, cursor: 'pointer',
                textAlign: 'left', transition: 'all 0.15s',
              }}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <p style={{ fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12, color: 'var(--text-muted)' }}>
          Colore
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              style={{
                padding: '9px 14px', borderRadius: 8,
                border: color === c ? '2px solid var(--blue)' : '1.5px solid var(--border)',
                background: color === c ? 'var(--blue-light)' : 'white',
                color: color === c ? 'var(--blue-dark)' : 'var(--text)',
                fontWeight: color === c ? 700 : 500,
                fontSize: 14, cursor: 'pointer',
                textAlign: 'left', transition: 'all 0.15s',
                display: 'flex', alignItems: 'center', gap: 10,
              }}
            >
              {c !== 'Tutti' && (
                <span style={{
                  width: 12, height: 12, borderRadius: '50%',
                  background: colorDots[c],
                  display: 'inline-block',
                  border: c === 'giallo' ? '1px solid #ccc' : 'none',
                }} />
              )}
              {c === 'Tutti' ? 'Tutti' : colorLabels[c]}
            </button>
          ))}
        </div>
      </div>

      {/* Serie */}
      <div>
        <p style={{ fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12, color: 'var(--text-muted)' }}>
          Serie
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {series.map((s) => (
            <button
              key={s}
              onClick={() => setSerie(s)}
              style={{
                padding: '6px 12px', borderRadius: 8,
                border: serie === s ? '2px solid var(--blue)' : '1.5px solid var(--border)',
                background: serie === s ? 'var(--blue)' : 'white',
                color: serie === s ? 'white' : 'var(--text)',
                fontWeight: 600, fontSize: 12,
                cursor: 'pointer', transition: 'all 0.15s',
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Disponibilità */}
      <div>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={onlyStock}
            onChange={(e) => setOnlyStock(e.target.checked)}
            style={{ width: 18, height: 18, cursor: 'pointer', accentColor: 'var(--blue)' }}
          />
          <span style={{ fontWeight: 500, fontSize: 14 }}>Solo prodotti disponibili</span>
        </label>
      </div>

      {/* Reset */}
      {activeFilters.length > 0 && (
        <button
          onClick={() => { setBrand('Tutti'); setColor('Tutti'); setSerie('Tutti'); setOnlyStock(false); setSearch('') }}
          style={{
            padding: '10px 16px', borderRadius: 8,
            border: '1.5px solid var(--border)',
            background: 'white', color: 'var(--text-muted)',
            fontWeight: 500, fontSize: 14, cursor: 'pointer',
          }}
        >
          Rimuovi filtri ({activeFilters.length})
        </button>
      )}
    </div>
  )

  return (
    <div style={{ background: 'var(--surface)', minHeight: '100vh' }}>
      {/* Page header */}
      <div style={{ background: 'var(--ink)', padding: '40px 0' }}>
        <div className="container">
          <h1 style={{ color: 'white', fontSize: 'clamp(28px, 4vw, 42px)', marginBottom: 8 }}>
            Catalogo Toner Originali
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15 }}>
            {products.length} referenze HP e Brother — 100% originali
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 24px' }}>
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span style={{ fontWeight: 600, fontSize: 14 }}>
              {filtered.length} prodotti
            </span>
            {search && (
              <span style={{ color: 'var(--text-muted)', fontSize: 14, marginLeft: 8 }}>
                per "{search}"
              </span>
            )}
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {/* Mobile filter btn */}
            <button
              onClick={() => setMobileFilter(true)}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '9px 14px', borderRadius: 8,
                border: '1.5px solid var(--border)',
                background: 'white', cursor: 'pointer',
                fontWeight: 600, fontSize: 13,
              }}
              className="lg:hidden"
            >
              <Filter size={15} /> Filtri
              {activeFilters.length > 0 && (
                <span style={{
                  background: 'var(--blue)', color: 'white',
                  borderRadius: 10, padding: '1px 6px', fontSize: 11, fontWeight: 700,
                }}>
                  {activeFilters.length}
                </span>
              )}
            </button>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              style={{
                padding: '9px 14px', borderRadius: 8,
                border: '1.5px solid var(--border)',
                background: 'white', cursor: 'pointer',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 13, fontWeight: 500,
              }}
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Active filter tags */}
        {activeFilters.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
            {activeFilters.map((f) => (
              <span key={f} style={{
                background: 'var(--blue-light)', color: 'var(--blue-dark)',
                padding: '4px 12px', borderRadius: 100,
                fontSize: 13, fontWeight: 600,
                display: 'flex', alignItems: 'center', gap: 6,
              }}>
                {f}
              </span>
            ))}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 28, alignItems: 'start' }}>
          {/* Sidebar desktop */}
          <aside style={{
            background: 'white',
            borderRadius: 16,
            border: '1.5px solid var(--border)',
            padding: 24,
            position: 'sticky',
            top: 100,
          }}
          className="hidden lg:block"
          >
            <p style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 700, fontSize: 16, marginBottom: 24 }}>
              Filtri
            </p>
            <FiltersPanel />
          </aside>

          {/* Products grid */}
          <div>
            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 0' }}>
                <p style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Nessun prodotto trovato</p>
                <p style={{ color: 'var(--text-muted)' }}>Prova a modificare i filtri di ricerca</p>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: 16,
              }}>
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFilter && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 900,
          background: 'rgba(0,0,0,0.5)',
        }}
          onClick={() => setMobileFilter(false)}
        >
          <div
            style={{
              position: 'absolute', left: 0, top: 0, bottom: 0,
              width: 300, background: 'white',
              padding: 24, overflowY: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
              <h2 style={{ fontSize: 20 }}>Filtri</h2>
              <button onClick={() => setMobileFilter(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={22} />
              </button>
            </div>
            <FiltersPanel />
            <button
              onClick={() => setMobileFilter(false)}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: 24 }}
            >
              Mostra {filtered.length} prodotti
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
