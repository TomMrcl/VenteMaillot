import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { useStore } from '@/lib/store'
import { eur } from '@/lib/data'
import { fetchProducts, fetchOrders, advanceOrderStatus } from '@/lib/api'
import { supabase } from '@/lib/supabase'
import Placeholder from '@/components/ui/Placeholder'
import Mark from '@/components/ui/Mark'
import { IBox, IBag, IGear, IArrowL, IEdit, ITrash } from '@/lib/icons'

const STATUS_CYCLE = ["En attente", "Expédiée", "Livrée"]
const statusClass = (s) => ({ "En attente": "st-wait", "Expédiée": "st-ship", "Livrée": "st-done" }[s] || "st-wait")
const stockClass = (s) => ({ "Actif": "st-active", "Stock faible": "st-low", "Rupture": "st-out" }[s] || "st-active")

function Stat({ k, v, d }) {
  return (
    <div className="stat">
      <div className="stat-k">{k}</div>
      <div className="stat-v">{v}</div>
      {d && <div className="stat-d">{d}</div>}
    </div>
  )
}

function ProductsView() {
  const { toast } = useStore()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts().then(data => { setProducts(data); setLoading(false) })
  }, [])

  if (loading) return <div className="kicker" style={{ color: "var(--ink-dim)", padding: 40 }}>Chargement…</div>

  return (
    <div>
      <div className="stat-grid">
        <Stat k="Produits actifs" v={products.filter(p => p.status !== "Rupture").length} d="↑ 2 ce mois" />
        <Stat k="Stock total" v={products.reduce((n, p) => n + p.stock, 0)} d="unités" />
        <Stat k="Stock faible" v={products.filter(p => p.status === "Stock faible").length} d="à réassortir" />
        <Stat k="Ruptures" v={products.filter(p => p.status === "Rupture").length} d="action requise" />
      </div>
      <div className="table-wrap">
        <table className="tbl">
          <thead>
            <tr>
              {["Produit", "Catégorie", "Prix", "Stock", "Statut", ""].map((h, i) => (
                <th key={i} style={i === 5 ? { textAlign: "right" } : undefined}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Placeholder label="" ratio="1/1" style={{ width: 38, borderRadius: 4 }} />
                    <div>
                      <div style={{ fontWeight: 600 }}>{p.name}</div>
                      <div className="mono" style={{ fontSize: 11, color: "var(--ink-faint)" }}>{p.id}</div>
                    </div>
                  </div>
                </td>
                <td style={{ color: "var(--ink-dim)" }}>{p.cat}</td>
                <td className="num">{eur(p.price)}</td>
                <td className="num" style={{ color: p.stock === 0 ? "#E5727A" : p.stock < 15 ? "#F59E0B" : "var(--ink)" }}>{p.stock}</td>
                <td><span className={`st-badge ${stockClass(p.status)}`}>{p.status}</span></td>
                <td>
                  <div style={{ display: "flex", gap: 4, justifyContent: "flex-end" }}>
                    <button className="admin-act" title="Éditer" onClick={() => toast({ title: "Édition", sub: `${p.name} — ouverture de la fiche` })}>
                      <IEdit size={16} />
                    </button>
                    <button className="admin-act danger" title="Supprimer" onClick={() => toast({ type: "error", title: "Suppression", sub: `${p.name} retiré du catalogue` })}>
                      <ITrash size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function OrdersView() {
  const { toast } = useStore()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrders().then(data => { setOrders(data); setLoading(false) })
  }, [])

  const advance = async (id) => {
    const order = orders.find(o => o.id === id)
    if (!order) return
    const next = await advanceOrderStatus(id, order.status)
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: next } : o))
    toast({ title: "Statut mis à jour", sub: `${id} → ${next}` })
  }

  const revenue = orders.reduce((s, o) => s + o.total, 0)

  if (loading) return <div className="kicker" style={{ color: "var(--ink-dim)", padding: 40 }}>Chargement…</div>

  return (
    <div>
      <div className="stat-grid">
        <Stat k="Commandes" v={orders.length} d="aujourd'hui : 4" />
        <Stat k="Chiffre d'affaires" v={eur(revenue)} d="↑ 18% / semaine" />
        <Stat k="En attente" v={orders.filter(o => o.status === "En attente").length} d="à expédier" />
        <Stat k="Panier moyen" v={eur(Math.round(revenue / orders.length))} d="par commande" />
      </div>
      <div className="table-wrap">
        <table className="tbl">
          <thead>
            <tr>
              {["Numéro", "Client", "Date", "Articles", "Total", "Statut", ""].map((h, i) => (
                <th key={i} style={i === 6 ? { textAlign: "right" } : undefined}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td className="mono" style={{ fontSize: 13, color: "var(--accent)" }}>{o.id}</td>
                <td>
                  <div style={{ fontWeight: 600 }}>{o.client}</div>
                  <div style={{ fontSize: 12, color: "var(--ink-faint)" }}>{o.email}</div>
                </td>
                <td style={{ color: "var(--ink-dim)", fontSize: 13 }}>{o.date}</td>
                <td className="num">{o.items}</td>
                <td className="num">{eur(o.total)}</td>
                <td><span className={`st-badge ${statusClass(o.status)}`}>{o.status}</span></td>
                <td style={{ textAlign: "right" }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => advance(o.id)}>Avancer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function SettingsView() {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--radius)", padding: 32, maxWidth: 560 }}>
      <div className="eyebrow" style={{ marginBottom: 16 }}>Paramètres boutique</div>
      <p style={{ color: "var(--ink-dim)", fontSize: 14 }}>Configuration Supabase, Stripe et les paramètres de la boutique seront disponibles ici.</p>
    </div>
  )
}

const NAV_ITEMS = [
  ["products", IBox, "Produits"],
  ["orders", IBag, "Commandes"],
  ["settings", IGear, "Paramètres"],
]

export default function Admin() {
  const navigate = useNavigate()
  const [view, setView] = useState("products")

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut()
    navigate("/admin/login")
  }

  const topbarTitles = { products: "Produits", orders: "Commandes", settings: "Paramètres" }

  return (
    <div className="admin">
      <aside className="admin-side">
        <div className="logo">
          <Mark size={20} /> FORZA STUDIO
        </div>
        {NAV_ITEMS.map(([k, Icon, label]) => (
          <div key={k} className={`admin-navitem${view === k ? " active" : ""}`} onClick={() => setView(k)}>
            <Icon size={18} /> {label}
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <div className="admin-navitem" onClick={() => navigate("/")}>
          <IArrowL size={18} /> Retour boutique
        </div>
        <div className="admin-navitem" style={{ color: "var(--ink-dim)" }} onClick={handleLogout}>
          <LogOut size={18} /> Déconnexion
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 10px 4px", borderTop: "1px solid var(--line)", marginTop: 8 }}>
          <div className="ph" style={{ width: 32, height: 32, borderRadius: 99, background: "var(--accent)" }} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>A. Forza</div>
            <div className="kicker" style={{ fontSize: 10 }}>Admin</div>
          </div>
        </div>
      </aside>
      <main className="admin-main">
        <div className="admin-topbar">
          <h1 className="display" style={{ fontSize: 28 }}>{topbarTitles[view]}</h1>
          {view === "products" && (
            <button className="btn btn-accent btn-sm">+ Ajouter un produit</button>
          )}
        </div>
        <div className="admin-body">
          {view === "products" && <ProductsView />}
          {view === "orders" && <OrdersView />}
          {view === "settings" && <SettingsView />}
        </div>
      </main>
    </div>
  )
}
