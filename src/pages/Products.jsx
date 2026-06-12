import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { COLORS, SIZES, eur } from '@/lib/data'
import { fetchProducts } from '@/lib/api'
import ProductCard from '@/components/ui/ProductCard'
import SkeletonCard from '@/components/ui/SkeletonCard'

function FilterBar({ filters, setFilters, sort, setSort, count, onReset }) {
  const toggleSize = (s) => setFilters(f => ({ ...f, sizes: f.sizes.includes(s) ? f.sizes.filter(x => x !== s) : [...f.sizes, s] }))
  const toggleColor = (c) => setFilters(f => ({ ...f, colors: f.colors.includes(c) ? f.colors.filter(x => x !== c) : [...f.colors, c] }))
  const allColors = Object.keys(COLORS)
  const hasFilters = filters.sizes.length || filters.colors.length || filters.maxPrice < 59

  return (
    <div className="filter-bar">
      <div className="filter-bar-inner">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="kicker">Taille</span>
          <div style={{ display: "flex", gap: 6 }}>
            {SIZES.map(s => (
              <button key={s} onClick={() => toggleSize(s)} className="pill"
                aria-pressed={filters.sizes.includes(s)}
                style={{ minWidth: 38, height: 34, padding: "0 8px", fontSize: 11 }}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="kicker">Couleur</span>
          <div style={{ display: "flex", gap: 7 }}>
            {allColors.map(c => (
              <button key={c} onClick={() => toggleColor(c)} className="swatch"
                aria-pressed={filters.colors.includes(c)}
                title={COLORS[c].name}
                style={{ width: 22, height: 22, background: COLORS[c].hex }} />
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="kicker">Prix max</span>
          <input type="range" min={39} max={59} step={1} value={filters.maxPrice}
            onChange={(e) => setFilters(f => ({ ...f, maxPrice: +e.target.value }))}
            style={{ width: 120, accentColor: "var(--accent)" }} />
          <span className="mono" style={{ fontSize: 13, color: "var(--accent)", minWidth: 38 }}>{eur(filters.maxPrice)}</span>
        </div>
        <div className="filter-spacer" />
        <select className="input" value={sort} onChange={(e) => setSort(e.target.value)} style={{ width: "auto", padding: "9px 12px", fontSize: 13 }}>
          <option value="new">Tri : Nouveautés</option>
          <option value="price-asc">Prix croissant</option>
          <option value="price-desc">Prix décroissant</option>
          <option value="name">Alphabétique</option>
        </select>
        <span className="mono" style={{ fontSize: 12, color: "var(--ink-dim)" }}>{count} pièces</span>
        {hasFilters && <button className="btn btn-ghost btn-sm" onClick={onReset}>Réinitialiser</button>}
      </div>
    </div>
  )
}

export default function Products() {
  const navigate = useNavigate()
  const [allProducts, setAllProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ sizes: [], colors: [], maxPrice: 59 })
  const [sort, setSort] = useState("new")
  const [page, setPage] = useState(1)
  const PER = 9

  useEffect(() => {
    fetchProducts().then(data => { setAllProducts(data); setLoading(false) })
  }, [])

  let list = allProducts.filter(p =>
    p.price <= filters.maxPrice &&
    (filters.sizes.length === 0 || filters.sizes.some(s => p.sizes.includes(s) && !p.soldSizes.includes(s))) &&
    (filters.colors.length === 0 || filters.colors.some(c => p.colors.includes(c)))
  )
  if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price)
  else if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price)
  else if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name))
  else list = [...list].sort((a, b) => (b.badge === "NEW") - (a.badge === "NEW"))

  const reset = () => { setFilters({ sizes: [], colors: [], maxPrice: 59 }); setPage(1) }
  const shown = list.slice(0, page * PER)
  const hasMore = shown.length < list.length

  return (
    <div>
      <div className="wrap" style={{ padding: "48px 28px 28px" }}>
        <div className="eyebrow" style={{ marginBottom: 14 }}>Collection 26 · Saison complète</div>
        <h1 className="display" style={{ fontSize: "clamp(48px, 9vw, 130px)", lineHeight: .85 }}>La Collection</h1>
        <p style={{ color: "var(--ink-dim)", fontSize: 16, marginTop: 16, maxWidth: 520 }}>
          Douze pièces, une obsession : le football comme matière première du style urbain.
        </p>
      </div>
      <FilterBar filters={filters} setFilters={setFilters} sort={sort} setSort={setSort} count={list.length} onReset={reset} />
      <div className="wrap" style={{ padding: "32px 28px 40px" }}>
        {loading ? (
          <div className="grid-3">{Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}</div>
        ) : list.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "var(--ink-dim)" }}>
            <div className="display" style={{ fontSize: 48, color: "var(--ink)" }}>Hors-jeu</div>
            <p style={{ marginTop: 8 }}>Aucune pièce ne correspond à ces filtres.</p>
            <button className="btn btn-ghost" style={{ marginTop: 20 }} onClick={reset}>Réinitialiser les filtres</button>
          </div>
        ) : (
          <>
            <div className="grid-3">
              {shown.map((p, i) => <ProductCard key={p.id} product={p} index={i % PER} />)}
            </div>
            {hasMore && (
              <div style={{ display: "flex", justifyContent: "center", marginTop: 44 }}>
                <button className="btn btn-ghost btn-lg" onClick={() => setPage(p => p + 1)}>
                  Charger plus ({list.length - shown.length})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
