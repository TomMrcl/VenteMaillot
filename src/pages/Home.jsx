import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchProducts } from '@/lib/api'
import ProductCard from '@/components/ui/ProductCard'
import SkeletonCard from '@/components/ui/SkeletonCard'
import Placeholder from '@/components/ui/Placeholder'
import { IArrowR, ITruck, IBox, IBall, IStar } from '@/lib/icons'

function ProductGrid({ products, cols = 3, loading }) {
  const cls = cols === 4 ? "grid-4" : "grid-3"
  if (loading) return (
    <div className={cls}>
      {Array.from({ length: cols === 4 ? 4 : 3 }).map((_, i) => <SkeletonCard key={i} />)}
    </div>
  )
  return (
    <div className={cls}>
      {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
    </div>
  )
}

function Hero() {
  const navigate = useNavigate()
  return (
    <section style={{ position: "relative", borderBottom: "1px solid var(--line)", overflow: "hidden" }}>
      <Placeholder label="HERO — VISUEL TERRAIN / VESTIAIRE 16:9" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,10,10,.92) 0%, rgba(10,10,10,.45) 45%, rgba(10,10,10,.7) 100%)" }} />
      <div className="wrap" style={{ position: "relative", minHeight: "calc(100vh - var(--header-h))", display: "flex", flexDirection: "column", justifyContent: "flex-end", paddingBottom: 64, paddingTop: 80 }}>
        <div className="fade-up" style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
          <span className="badge badge-new">Collection 26</span>
          <span className="kicker">Édition limitée · Fabriqué au Portugal</span>
        </div>
        <h1 className="display fade-up" style={{ fontSize: "clamp(72px, 15vw, 220px)", lineHeight: .82, animationDelay: "60ms", letterSpacing: ".005em" }}>
          Wear<br />the <span style={{ color: "var(--accent)" }}>Game</span>
        </h1>
        <p className="fade-up" style={{ maxWidth: 480, color: "var(--ink)", fontSize: 18, marginTop: 26, animationDelay: "120ms", lineHeight: 1.55 }}>
          Des t-shirts nés sur les terrains et portés en ville. La culture foot, sans le maillot de club.{" "}
          <span style={{ color: "var(--ink-dim)" }}>Coton lourd, coupes étudiées, esprit de tribune.</span>
        </p>
        <div className="fade-up" style={{ display: "flex", gap: 14, marginTop: 34, flexWrap: "wrap", animationDelay: "180ms" }}>
          <button className="btn btn-accent btn-lg" onClick={() => navigate("/produits")}>
            Voir la collection <IArrowR size={17} />
          </button>
          <button className="btn btn-ghost btn-lg" onClick={() => navigate("/produit/but-vainqueur")}>
            Le drop du moment
          </button>
        </div>
        <div className="fade-up" style={{ display: "flex", gap: 38, marginTop: 56, animationDelay: "240ms", flexWrap: "wrap" }}>
          {[["100%", "Coton biologique"], ["48H", "Livraison express"], ["∞", "Retours gratuits"]].map(([k, v]) => (
            <div key={v}>
              <div className="display" style={{ fontSize: 38, color: "var(--accent)" }}>{k}</div>
              <div className="kicker" style={{ marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const words = ["Numéro 10", "Vestiaire", "Tifo", "Ultras", "Derby", "But Vainqueur", "Hors-Jeu", "Maillot 09"]
  const Row = () => (
    <span>
      {words.flatMap((w, i) => [
        <span key={`w${i}`}>{w}</span>,
        <span key={`d${i}`} className="dotsep">✦</span>,
      ])}
    </span>
  )
  return (
    <div className="marquee">
      <div className="marquee-track">
        <Row /><Row />
      </div>
    </div>
  )
}

function Universe() {
  const navigate = useNavigate()
  return (
    <section className="section" style={{ borderTop: "1px solid var(--line)", background: "var(--bg-2)" }}>
      <div className="wrap two-col-equal">
        <div>
          <div className="eyebrow" style={{ marginBottom: 18 }}>Notre univers</div>
          <h2 className="display" style={{ fontSize: "clamp(40px, 5.5vw, 76px)", lineHeight: .9 }}>
            Le foot ne se<br />joue pas qu'à <span style={{ color: "var(--accent)" }}>11</span>
          </h2>
          <p style={{ color: "var(--ink-dim)", fontSize: 17, marginTop: 24, maxWidth: 460, lineHeight: 1.6 }}>
            Forza, c'est la passion du jeu sortie du stade. On dessine chaque pièce comme on prépare un match : avec exigence, mémoire et un brin d'irrévérence. Pas de logos de clubs, juste une culture commune, celle des virages, des terrains vagues et des troisièmes mi-temps.
          </p>
          <div style={{ display: "flex", gap: 28, marginTop: 32 }}>
            {[["12", "pièces / saison"], ["3", "drops par an"], ["1", "atelier européen"]].map(([k, v]) => (
              <div key={v}>
                <div className="display" style={{ fontSize: 44 }}>{k}</div>
                <div className="kicker" style={{ marginTop: 4 }}>{v}</div>
              </div>
            ))}
          </div>
          <button className="btn btn-ghost" style={{ marginTop: 32 }} onClick={() => navigate("/produits")}>
            Découvrir la maison <IArrowR size={16} />
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <Placeholder label="AMBIANCE TRIBUNE 3:4" ratio="3/4" style={{ borderRadius: "var(--radius)", marginTop: 30 }} />
          <Placeholder label="DÉTAIL TISSU 3:4" ratio="3/4" style={{ borderRadius: "var(--radius)" }} />
        </div>
      </div>
    </section>
  )
}

function MarketingStrip() {
  const items = [
    [ITruck, "Livraison 48h", "Offerte dès 80 €"],
    [IBox, "Retours gratuits", "30 jours pour changer d'avis"],
    [IBall, "Édition limitée", "Séries numérotées, jamais rééditées"],
    [IStar, "4,9 / 5", "Sur 2 400+ avis vérifiés"],
  ]
  return (
    <section className="wrap" style={{ paddingTop: 60 }}>
      <div className="mkt-strip">
        {items.map(([Icon, t, s], i) => (
          <div key={i} className="mkt-strip-item">
            <div style={{ color: "var(--accent)" }}><Icon size={26} /></div>
            <div>
              <div className="mono" style={{ fontSize: 13, fontWeight: 700 }}>{t}</div>
              <div style={{ color: "var(--ink-dim)", fontSize: 13, marginTop: 2 }}>{s}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts().then(data => { setProducts(data); setLoading(false) })
  }, [])

  const newProds = products.filter(p => p.badge === "NEW").slice(0, 3)
  const bestProds = products.filter(p => p.best).slice(0, 4)

  return (
    <div>
      <Hero />
      <Marquee />
      <section className="section wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Fraîchement arrivés</div>
            <h2 className="section-title">Nouveautés</h2>
          </div>
          <a className="section-link" onClick={() => navigate("/produits")} style={{ cursor: "pointer" }}>
            Tout voir <IArrowR size={15} />
          </a>
        </div>
        <ProductGrid products={newProds} cols={3} loading={loading} />
      </section>
      <Universe />
      <MarketingStrip />
      <section className="section wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Les indéboulonnables</div>
            <h2 className="section-title">Meilleures ventes</h2>
          </div>
          <a className="section-link" onClick={() => navigate("/produits")} style={{ cursor: "pointer" }}>
            Tout voir <IArrowR size={15} />
          </a>
        </div>
        <ProductGrid products={bestProds} cols={4} loading={loading} />
      </section>
    </div>
  )
}
