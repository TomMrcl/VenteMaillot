import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <div className="wrap" style={{ padding: "90px 28px", textAlign: "center" }}>
      <div className="eyebrow" style={{ marginBottom: 16 }}>Erreur 404</div>
      <h1 className="display" style={{ fontSize: "clamp(80px,18vw,220px)", lineHeight: .85 }}>
        Hors-<br />Jeu
      </h1>
      <p style={{ color: "var(--ink-dim)", fontSize: 17, marginTop: 20, maxWidth: 400, margin: "20px auto 0" }}>
        Cette page n'existe pas. Elle a peut-être changé de numéro.
      </p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 36, flexWrap: "wrap" }}>
        <button className="btn btn-accent btn-lg" onClick={() => navigate("/")}>Retour à l'accueil</button>
        <button className="btn btn-ghost btn-lg" onClick={() => navigate("/produits")}>Voir la collection</button>
      </div>
    </div>
  )
}
