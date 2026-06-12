import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useStore } from '@/lib/store'
import { ICart, ISearch, IMenu, IClose } from '@/lib/icons'
import Mark from '@/components/ui/Mark'

export default function Header() {
  const { cartCount } = useStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const is = (path) => location.pathname === path
  const go = (path) => { setMenuOpen(false); navigate(path) }

  const navLinks = [
    ["/", "Accueil"],
    ["/produits", "Collection"],
    ["/admin", "Admin"],
  ]

  return (
    <>
      <header className="header">
        <div className="wrap header-inner">
          <a className="logo" onClick={() => go("/")} style={{ cursor: "pointer" }}>
            <Mark size={22} />
            FORZA STUDIO
          </a>
          <nav className="nav">
            {navLinks.map(([path, label]) => (
              <a key={path} className={is(path) ? "active" : ""} onClick={() => go(path)} style={{ cursor: "pointer" }}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <button className="icon-btn" aria-label="Recherche">
              <ISearch size={19} />
            </button>
            <button className="icon-btn" aria-label="Panier" onClick={() => go("/panier")}>
              <ICart size={20} />
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
            <button className="icon-btn burger" aria-label="Menu" onClick={() => setMenuOpen(m => !m)}>
              {menuOpen ? <IClose size={20} /> : <IMenu size={20} />}
            </button>
          </div>
        </div>
      </header>
      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map(([path, label]) => (
            <a key={path} onClick={() => go(path)}>{label}</a>
          ))}
          <a onClick={() => go("/panier")}>Panier</a>
        </div>
      )}
    </>
  )
}
