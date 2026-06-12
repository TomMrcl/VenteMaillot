import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '@/lib/store'
import { saveOrder } from '@/lib/api'
import { COLORS, eur } from '@/lib/data'
import Placeholder from '@/components/ui/Placeholder'
import { IArrowR, IArrowL, IBag, ITrash, IMinus, IPlus } from '@/lib/icons'

const SHIP_FREE = 80
const SHIP_COST = 5.9

function CartLine({ line }) {
  const { setQty, removeLine } = useStore()
  return (
    <div style={{ display: "grid", gridTemplateColumns: "92px 1fr auto", gap: 18, padding: "20px 0", borderBottom: "1px solid var(--line)", alignItems: "center" }}>
      <Placeholder label={line.name.split(" ")[0].toUpperCase()} ratio="4/5" style={{ borderRadius: "var(--radius)", width: 92 }} />
      <div>
        <div className="card-cat">{line.cat}</div>
        <div className="display" style={{ fontSize: 26, marginTop: 2 }}>{line.name}</div>
        <div style={{ display: "flex", gap: 14, marginTop: 8, alignItems: "center" }}>
          <span className="mono" style={{ fontSize: 12, color: "var(--ink-dim)" }}>Taille {line.size}</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span className="dot" style={{ background: COLORS[line.color]?.hex, width: 12, height: 12 }} />
            <span className="mono" style={{ fontSize: 12, color: "var(--ink-dim)" }}>{COLORS[line.color]?.name}</span>
          </span>
        </div>
        <button className="kicker" style={{ color: "var(--ink-faint)", marginTop: 12, display: "inline-flex", gap: 6, alignItems: "center", textDecoration: "underline", textUnderlineOffset: 3 }} onClick={() => removeLine(line.key)}>
          <ITrash size={13} /> Retirer
        </button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 14 }}>
        <div className="mono" style={{ fontSize: 17, fontWeight: 600 }}>{eur(line.price * line.qty)}</div>
        <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--line-2)", borderRadius: "var(--radius)" }}>
          <button className="icon-btn" style={{ width: 34, height: 34 }} onClick={() => setQty(line.key, line.qty - 1)}><IMinus size={14} /></button>
          <span className="mono" style={{ width: 28, textAlign: "center", fontSize: 14 }}>{line.qty}</span>
          <button className="icon-btn" style={{ width: 34, height: 34 }} onClick={() => setQty(line.key, line.qty + 1)}><IPlus size={14} /></button>
        </div>
      </div>
    </div>
  )
}

export default function Cart() {
  const { cart, subtotal, clearCart, toast } = useStore()
  const navigate = useNavigate()
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const shipping = subtotal === 0 ? 0 : (subtotal >= SHIP_FREE ? 0 : SHIP_COST)
  const total = subtotal + shipping
  const progress = Math.min(100, (subtotal / SHIP_FREE) * 100)

  if (cart.length === 0) {
    return (
      <div className="wrap" style={{ padding: "90px 28px", textAlign: "center" }}>
        <div style={{ color: "var(--ink-faint)", display: "flex", justifyContent: "center", marginBottom: 18 }}>
          <IBag size={56} />
        </div>
        <h1 className="display" style={{ fontSize: 64 }}>Panier vide</h1>
        <p style={{ color: "var(--ink-dim)", marginTop: 10 }}>Le terrain t'attend. Va chercher ta pièce.</p>
        <button className="btn btn-accent btn-lg" style={{ marginTop: 26 }} onClick={() => navigate("/produits")}>
          Voir la collection <IArrowR size={16} />
        </button>
      </div>
    )
  }

  const checkout = async () => {
    setCheckoutLoading(true)
    try {
      const orderId = "FZ-" + Math.floor(1000 + Math.random() * 9000)
      const order = {
        number: orderId,
        lines: cart.map(l => ({ ...l })),
        subtotal, shipping, total,
        status: 'Paiement en cours',
        date: new Date().toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" }),
      }
      await saveOrder(order)
      sessionStorage.setItem('pending_order', JSON.stringify(order))

      const res = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lines: cart.map(l => ({ name: l.name, price: l.price, qty: l.qty, size: l.size })),
          orderId,
          shipping,
        }),
      })

      const { url, error } = await res.json()
      if (error || !url) throw new Error(error ?? 'No URL returned')

      clearCart()
      window.location.href = url
    } catch {
      toast({ type: 'error', title: 'Erreur paiement', sub: 'Impossible de créer la session Stripe.' })
      setCheckoutLoading(false)
    }
  }

  return (
    <div className="wrap" style={{ padding: "44px 28px 0" }}>
      <h1 className="display" style={{ fontSize: "clamp(48px,8vw,104px)", lineHeight: .85 }}>Panier</h1>
      <div className="two-col" style={{ marginTop: 32 }}>
        <div>
          {cart.map(l => <CartLine key={l.key} line={l} />)}
          <button className="section-link" style={{ marginTop: 24, cursor: "pointer" }} onClick={() => navigate("/produits")}>
            <IArrowL size={15} /> Continuer mes achats
          </button>
        </div>
        <div className="cart-summary">
          <h3 className="display" style={{ fontSize: 30 }}>Résumé</h3>
          <div style={{ margin: "18px 0 22px" }}>
            <div className="mono" style={{ fontSize: 11.5, color: "var(--ink-dim)", marginBottom: 8 }}>
              {shipping === 0 ? "✦ Livraison offerte débloquée" : `Plus que ${eur(SHIP_FREE - subtotal)} pour la livraison offerte`}
            </div>
            <div style={{ height: 5, background: "var(--bg)", borderRadius: 99, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${progress}%`, background: "var(--accent)", transition: "width .4s" }} />
            </div>
          </div>
          <div className="divider" style={{ margin: "4px 0 18px" }} />
          {[["Sous-total", eur(subtotal)], ["Livraison", shipping === 0 ? "Offerte" : eur(shipping)]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", fontSize: 15, color: "var(--ink-dim)" }}>
              <span>{k}</span>
              <span className="mono" style={{ color: v === "Offerte" ? "var(--accent)" : "var(--ink)" }}>{v}</span>
            </div>
          ))}
          <div className="divider" style={{ margin: "12px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span className="display" style={{ fontSize: 26 }}>Total</span>
            <span className="mono" style={{ fontSize: 24, fontWeight: 700, color: "var(--accent)" }}>{eur(total)}</span>
          </div>
          <div className="kicker" style={{ marginTop: 4 }}>TVA incluse</div>
          <button className="btn btn-accent btn-block btn-lg" style={{ marginTop: 22 }} onClick={checkout} disabled={checkoutLoading}>
            {checkoutLoading ? "Redirection…" : <><span>Passer la commande</span> <IArrowR size={17} /></>}
          </button>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 16, color: "var(--ink-faint)", fontSize: 11, fontFamily: "var(--font-mono)", letterSpacing: ".1em" }}>
            VISA · MASTERCARD · PAYPAL
          </div>
        </div>
      </div>
      <div style={{ height: 40 }} />
    </div>
  )
}
