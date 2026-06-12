import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import Mark from '@/components/ui/Mark'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError("Email ou mot de passe incorrect.")
      setLoading(false)
    } else {
      navigate("/admin")
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)" }}>
      <div style={{ width: "100%", maxWidth: 400, padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ display: "inline-flex", justifyContent: "center", marginBottom: 16 }}>
            <Mark size={40} />
          </div>
          <h1 className="display" style={{ fontSize: 40 }}>Admin</h1>
          <p className="kicker" style={{ marginTop: 8 }}>Accès réservé</p>
        </div>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label className="kicker" style={{ display: "block", marginBottom: 8 }}>Email</label>
            <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@forzastudio.fr" required />
          </div>
          <div>
            <label className="kicker" style={{ display: "block", marginBottom: 8 }}>Mot de passe</label>
            <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />
          </div>
          {error && (
            <div style={{ color: "#e5484d", fontSize: 13, fontFamily: "var(--font-mono)", padding: "10px 14px", background: "rgba(229,72,77,.08)", borderRadius: "var(--radius)" }}>
              {error}
            </div>
          )}
          <button type="submit" className="btn btn-accent btn-block" style={{ marginTop: 8 }} disabled={loading}>
            {loading ? "Connexion…" : "Se connecter"}
          </button>
        </form>
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <a onClick={() => navigate("/")} className="kicker" style={{ cursor: "pointer", color: "var(--ink-dim)" }}>
            ← Retour à la boutique
          </a>
        </div>
      </div>
    </div>
  )
}
