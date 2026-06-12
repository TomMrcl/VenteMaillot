import { useState, useEffect } from 'react'
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom'
import { COLORS, eur } from '@/lib/data'
import Placeholder from '@/components/ui/Placeholder'
import { IArrowR } from '@/lib/icons'

export default function Confirmation() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [searchParams] = useSearchParams()
  const [order, setOrder] = useState(state?.order ?? null)

  useEffect(() => {
    if (searchParams.get('session_id') && !order) {
      const saved = sessionStorage.getItem('pending_order')
      if (saved) {
        setOrder(JSON.parse(saved))
        sessionStorage.removeItem('pending_order')
      }
    }
  }, [])

  if (!order) {
    return (
      <div className="wrap" style={{ padding: "90px 28px", textAlign: "center" }}>
        <h1 className="display" style={{ fontSize: 56 }}>Aucune commande</h1>
        <button className="btn btn-accent" style={{ marginTop: 20 }} onClick={() => navigate("/")}>Retour à la boutique</button>
      </div>
    )
  }

  return (
    <div className="wrap" style={{ padding: "70px 28px 0", maxWidth: 720 }}>
      <div style={{ textAlign: "center" }}>
        <div className="check-badge">
          <svg width={46} height={46} viewBox="0 0 24 24" fill="none" stroke="var(--accent-ink)" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
            <path className="check-path" d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <div className="eyebrow" style={{ marginTop: 28 }}>Commande confirmée</div>
        <h1 className="display" style={{ fontSize: "clamp(44px,7vw,84px)", lineHeight: .9, marginTop: 12 }}>
          But !<br />C'est validé
        </h1>
        <p style={{ color: "var(--ink-dim)", fontSize: 16, marginTop: 16 }}>
          Merci pour ta commande. Un e-mail de confirmation arrive. Commande{" "}
          <span className="mono" style={{ color: "var(--accent)" }}>#{order.number}</span>.
        </p>
      </div>

      <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--radius)", padding: 26, marginTop: 40 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          <div>
            <div className="kicker">Commande</div>
            <div className="mono" style={{ fontSize: 16, marginTop: 3 }}>#{order.number}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="kicker">Date</div>
            <div className="mono" style={{ fontSize: 16, marginTop: 3 }}>{order.date}</div>
          </div>
        </div>
        <div className="divider" style={{ marginBottom: 6 }} />
        {order.lines.map(l => (
          <div key={l.key} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: "1px solid var(--line)" }}>
            <Placeholder label={l.name.split(" ")[0].toUpperCase()} ratio="4/5" style={{ width: 48, borderRadius: 3 }} />
            <div style={{ flex: 1 }}>
              <div className="display" style={{ fontSize: 20 }}>{l.name}</div>
              <div className="mono" style={{ fontSize: 11, color: "var(--ink-dim)", marginTop: 2 }}>
                {l.size} · {COLORS[l.color]?.name} · ×{l.qty}
              </div>
            </div>
            <div className="mono" style={{ fontSize: 15 }}>{eur(l.price * l.qty)}</div>
          </div>
        ))}
        <div style={{ marginTop: 16 }}>
          {[["Sous-total", eur(order.subtotal)], ["Livraison", order.shipping === 0 ? "Offerte" : eur(order.shipping)]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", color: "var(--ink-dim)", fontSize: 14 }}>
              <span>{k}</span><span className="mono">{v}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 12, marginTop: 6, borderTop: "1px solid var(--line)" }}>
            <span className="display" style={{ fontSize: 24 }}>Total</span>
            <span className="mono" style={{ fontSize: 20, fontWeight: 700, color: "var(--accent)" }}>{eur(order.total)}</span>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 32 }}>
        <button className="btn btn-accent btn-lg" onClick={() => navigate("/")}>Retour à la boutique</button>
        <button className="btn btn-ghost btn-lg" onClick={() => navigate("/produits")}>Continuer mes achats</button>
      </div>
      <div style={{ height: 50 }} />
    </div>
  )
}
