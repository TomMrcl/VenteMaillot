import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { COLORS, eur } from '@/lib/data'
import { fetchProduct, fetchProducts } from '@/lib/api'
import { useStore } from '@/lib/store'
import Placeholder from '@/components/ui/Placeholder'
import ProductCard from '@/components/ui/ProductCard'
import { ICart, IArrowR, IStar, ITruck, IBox, IBall, IMinus, IPlus } from '@/lib/icons'

const ANGLES = ["FACE", "DOS", "DÉTAIL", "PORTÉ"]

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, toast } = useStore()

  const [product, setProduct] = useState(null)
  const [allProducts, setAllProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [size, setSize] = useState(null)
  const [color, setColor] = useState(null)
  const [qty, setQty] = useState(1)
  const [angle, setAngle] = useState(0)
  const [err, setErr] = useState(false)

  useEffect(() => {
    setLoading(true)
    Promise.all([fetchProduct(id), fetchProducts()]).then(([p, all]) => {
      const resolved = p ?? all[0] ?? null
      setProduct(resolved)
      setAllProducts(all)
      setColor(resolved?.colors[0] ?? null)
      setSize(null); setQty(1); setAngle(0); setErr(false)
      setLoading(false)
    })
  }, [id])

  if (loading || !product) return (
    <div className="wrap" style={{ padding: "80px 28px", color: "var(--ink-dim)", fontFamily: "var(--font-mono)", fontSize: 13 }}>
      Chargement…
    </div>
  )

  const soldOut = product.status === "Rupture"

  const handleAdd = () => {
    if (!size) { setErr(true); toast({ type: "error", title: "Taille requise", sub: "Sélectionne une taille avant d'ajouter." }); return }
    addToCart(product, size, color, qty)
    toast({ type: "add", title: "Ajouté au panier", sub: `${product.name} · ${size} · ${COLORS[color].name}`, color: COLORS[color].hex })
  }

  const related = allProducts.filter(p => p.id !== product.id && p.cat === product.cat).slice(0, 3)
  const fill = related.length < 3 ? allProducts.filter(p => p.id !== product.id && !related.includes(p)).slice(0, 3 - related.length) : []
  const recs = [...related, ...fill]

  return (
    <div className="wrap" style={{ padding: "26px 28px 0" }}>
      <div className="kicker" style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        <a onClick={() => navigate("/")} style={{ cursor: "pointer" }}>Accueil</a>
        <span>/</span>
        <a onClick={() => navigate("/produits")} style={{ cursor: "pointer" }}>Collection</a>
        <span>/</span>
        <span style={{ color: "var(--ink)" }}>{product.name}</span>
      </div>

      <div className="product-layout">
        {/* Gallery */}
        <div className="product-gallery">
          <div style={{ position: "relative" }}>
            <Placeholder label={`${product.name.toUpperCase()} — ${ANGLES[angle]} 4:5`} ratio="4/5" style={{ borderRadius: "var(--radius)" }} />
            {product.badge === "NEW" && <span className="badge badge-new" style={{ position: "absolute", top: 16, left: 16 }}>New</span>}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginTop: 10 }}>
            {ANGLES.map((a, i) => (
              <button key={a} onClick={() => setAngle(i)} style={{ border: i === angle ? "1px solid var(--accent)" : "1px solid var(--line)", borderRadius: "var(--radius)", padding: 0, overflow: "hidden" }}>
                <Placeholder label={a} ratio="1/1" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="card-cat" style={{ fontSize: 11 }}>{product.cat}</div>
          <h1 className="display" style={{ fontSize: "clamp(48px, 7vw, 86px)", lineHeight: .9, marginTop: 8 }}>{product.name}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14 }}>
            <span className="mono" style={{ fontSize: 26, fontWeight: 600 }}>{eur(product.price)}</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "var(--accent)" }}>
              <IStar size={15} />
              <span className="mono" style={{ fontSize: 13, color: "var(--ink-dim)" }}>4,9 · 312 avis</span>
            </span>
          </div>
          <p style={{ color: "var(--ink-dim)", fontSize: 16, lineHeight: 1.65, marginTop: 22, maxWidth: 460 }}>{product.desc}</p>

          <div className="divider" style={{ margin: "28px 0" }} />

          {/* Color */}
          <div style={{ marginBottom: 26 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span className="kicker">Couleur</span>
              <span className="mono" style={{ fontSize: 12, color: "var(--ink)" }}>{COLORS[color].name}</span>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              {product.colors.map(c => (
                <button key={c} onClick={() => setColor(c)} className="swatch" aria-pressed={color === c}
                  title={COLORS[c].name} style={{ width: 34, height: 34, background: COLORS[c].hex }} />
              ))}
            </div>
          </div>

          {/* Size */}
          <div style={{ marginBottom: 26 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span className="kicker">Taille</span>
              <button className="kicker" style={{ color: "var(--ink-dim)", textDecoration: "underline", textUnderlineOffset: 3 }}>Guide des tailles</button>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {product.sizes.map(s => {
                const disabled = product.soldSizes.includes(s) || soldOut
                return (
                  <button key={s} disabled={disabled} onClick={() => { setSize(s); setErr(false) }}
                    className="pill" aria-pressed={size === s}
                    style={err && !size ? { borderColor: "#e5484d" } : undefined}>
                    {s}
                  </button>
                )
              })}
            </div>
            {err && !size && <div style={{ color: "#e5484d", fontSize: 12, marginTop: 8, fontFamily: "var(--font-mono)" }}>↑ Choisis une taille</div>}
          </div>

          {/* Qty + Add */}
          <div style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
            <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--line-2)", borderRadius: "var(--radius)" }}>
              <button className="icon-btn" onClick={() => setQty(q => Math.max(1, q - 1))}><IMinus size={16} /></button>
              <span className="mono" style={{ width: 32, textAlign: "center", fontSize: 15 }}>{qty}</span>
              <button className="icon-btn" onClick={() => setQty(q => Math.min(10, q + 1))}><IPlus size={16} /></button>
            </div>
            <button className="btn btn-accent btn-lg" style={{ flex: 1 }} disabled={soldOut} onClick={handleAdd}>
              {soldOut ? "Épuisé" : <><ICart size={18} /> {`Ajouter — ${eur(product.price * qty)}`}</>}
            </button>
          </div>

          {/* Perks */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 28 }}>
            {[[ITruck, "Livraison offerte dès 80 € · expédié sous 48h"], [IBox, "Retours gratuits sous 30 jours"], [IBall, "Série numérotée — édition limitée"]].map(([Icon, t], i) => (
              <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--ink-dim)", fontSize: 14 }}>
                <span style={{ color: "var(--accent)" }}><Icon size={18} /></span> {t}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="section-head">
          <h2 className="section-title" style={{ fontSize: "clamp(30px,4vw,48px)" }}>Vous aimerez aussi</h2>
          <a className="section-link" onClick={() => navigate("/produits")} style={{ cursor: "pointer" }}>
            Toute la collection <IArrowR size={15} />
          </a>
        </div>
        <div className="grid-3">
          {recs.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>
    </div>
  )
}
