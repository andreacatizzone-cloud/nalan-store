'use client'
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Search, ChevronRight } from 'lucide-react'
import { allPrinterModels } from '@/data/products'

export default function PrinterSearch() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const ref = useRef<HTMLDivElement>(null)

  const filtered = allPrinterModels
    .filter((m) => m.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 8)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSelect = (model: string) => {
    router.push(`/prodotti?stampante=${encodeURIComponent(model)}`)
    setOpen(false)
    setQuery('')
  }

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        background: 'white',
        borderRadius: 12,
        padding: '12px 16px',
        border: '2px solid rgba(255,255,255,0.3)',
        transition: 'border-color 0.2s',
      }}>
        <Search size={18} color="var(--text-muted)" />
        <input
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
          onFocus={() => setOpen(true)}
          placeholder="Es: Brother HL-L8260CDW, HP LaserJet M404..."
          style={{
            flex: 1, border: 'none', outline: 'none',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 15, color: 'var(--text)',
            background: 'transparent',
          }}
        />
        <button
          onClick={() => query && handleSelect(query)}
          style={{
            background: 'var(--ink)', color: 'white',
            border: 'none', borderRadius: 8,
            padding: '8px 16px',
            fontWeight: 600, fontSize: 14,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          Cerca
        </button>
      </div>

      {open && filtered.length > 0 && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0,
          background: 'white',
          border: '1.5px solid var(--border)',
          borderRadius: 12, marginTop: 6,
          boxShadow: '0 16px 40px rgba(0,0,0,0.12)',
          zIndex: 500, overflow: 'hidden',
        }}>
          {filtered.map((model) => (
            <button
              key={model}
              onClick={() => handleSelect(model)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                width: '100%', padding: '12px 16px',
                background: 'none', border: 'none',
                textAlign: 'left', cursor: 'pointer',
                fontSize: 14, color: 'var(--text)',
                borderBottom: '1px solid var(--border)',
                transition: 'background 0.1s',
              }}
              className="hover:bg-gray-50"
            >
              <span>{model}</span>
              <ChevronRight size={14} color="var(--text-muted)" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
