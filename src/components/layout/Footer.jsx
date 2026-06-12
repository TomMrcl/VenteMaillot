import { useNavigate } from 'react-router-dom'
import Mark from '@/components/ui/Mark'
import { IInstagram, IBall } from '@/lib/icons'

function Col({ title, links }) {
  return (
    <div>
      <h4>{title}</h4>
      <ul>
        {links.map(([label, onClick]) => (
          <li key={label}><a onClick={onClick}>{label}</a></li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const navigate = useNavigate()
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="logo" style={{ fontSize: 34, marginBottom: 14 }}>
              <Mark size={28} />
              FORZA STUDIO
            </div>
            <p style={{ color: "var(--ink-dim)", fontSize: 14, maxWidth: 280 }}>
              Marque française indépendante. Football culture, qualité vestiaire, esprit de tribune.
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <a className="icon-btn" style={{ border: "1px solid var(--line-2)" }}><IInstagram size={18} /></a>
              <a className="icon-btn" style={{ border: "1px solid var(--line-2)" }}><IBall size={18} /></a>
            </div>
          </div>
          <Col title="Boutique" links={[
            ["Nouveautés", () => navigate("/produits")],
            ["Meilleures ventes", () => navigate("/produits")],
            ["Toute la collection", () => navigate("/produits")],
          ]} />
          <Col title="Maison" links={[
            ["Notre histoire", () => navigate("/")],
            ["Fabrication", () => navigate("/")],
            ["Le journal", () => navigate("/")],
          ]} />
          <Col title="Aide" links={[
            ["Livraison & retours", () => navigate("/")],
            ["Guide des tailles", () => navigate("/")],
            ["Contact", () => navigate("/")],
          ]} />
        </div>
        <div className="footer-bottom">
          <span className="kicker">© 2026 FORZA STUDIO — Paris, France</span>
          <span className="kicker">CGV · Mentions légales · Confidentialité</span>
        </div>
      </div>
    </footer>
  )
}
