import { useNavigate } from 'react-router-dom'
import { useStore } from '@/lib/store'
import { COLORS, eur } from '@/lib/data'
import Placeholder from './Placeholder'
import ColorDots from './ColorDots'
import { IPlus, IHeart } from '@/lib/icons'

export default function ProductCard({ product, index = 0 }) {
  const navigate = useNavigate()
  const { addToCart, toast } = useStore()

  const open = () => navigate(`/produit/${product.id}`)

  const quickAdd = (e) => {
    e.stopPropagation()
    const size = "M"
    addToCart(product, size, product.colors[0], 1)
    toast({ type: "add", title: "Ajouté au panier", sub: `${product.name} · Taille ${size}`, color: COLORS[product.colors[0]]?.hex })
  }

  const soldOut = product.status === "Rupture"

  return (
    <article className="card fade-up" style={{ animationDelay: `${index * 40}ms`, cursor: "pointer" }} onClick={open}>
      <div className="card-media">
        <Placeholder label={product.name.toUpperCase()} />
        <div className="card-badges">
          {product.badge === "NEW" && <span className="badge badge-new">New</span>}
          {soldOut && <span className="badge badge-soldout">Épuisé</span>}
        </div>
        <button className="card-fav" aria-label="Favori" onClick={(e) => { e.stopPropagation(); toast({ title: "Favoris", sub: `${product.name} ajouté aux favoris` }) }}>
          <IHeart size={17} />
        </button>
        {!soldOut && (
          <div className="card-add">
            <button className="btn btn-accent" onClick={quickAdd}>
              <IPlus size={15} /> Ajouter
            </button>
          </div>
        )}
      </div>
      <div className="card-body">
        <div className="card-cat">{product.cat}</div>
        <h3 className="card-name">{product.name}</h3>
        <div className="card-row">
          <span className="card-price">{eur(product.price)}</span>
          <ColorDots colors={product.colors} />
        </div>
      </div>
    </article>
  )
}
