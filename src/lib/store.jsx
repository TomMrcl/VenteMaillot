import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react'

const LS_CART = "forza.cart.v1"
const load = (k, fb) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fb } catch { return fb } }
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }

const StoreCtx = createContext(null)
export const useStore = () => useContext(StoreCtx)

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load(LS_CART, []))
  useEffect(() => { save(LS_CART, cart) }, [cart])

  const lineKey = (id, size, color) => `${id}::${size}::${color}`

  const addToCart = useCallback((product, size, color, qty = 1) => {
    setCart(prev => {
      const key = lineKey(product.id, size, color)
      const ex = prev.find(l => l.key === key)
      if (ex) return prev.map(l => l.key === key ? { ...l, qty: Math.min(l.qty + qty, 10) } : l)
      return [...prev, { key, id: product.id, name: product.name, price: product.price, cat: product.cat, size, color, qty }]
    })
  }, [])

  const setQty = useCallback((key, qty) => {
    setCart(prev => qty <= 0 ? prev.filter(l => l.key !== key) : prev.map(l => l.key === key ? { ...l, qty: Math.min(qty, 10) } : l))
  }, [])

  const removeLine = useCallback((key) => setCart(prev => prev.filter(l => l.key !== key)), [])
  const clearCart = useCallback(() => setCart([]), [])

  const cartCount = cart.reduce((n, l) => n + l.qty, 0)
  const subtotal = cart.reduce((s, l) => s + l.price * l.qty, 0)

  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)
  const toast = useCallback((opts) => {
    const id = ++idRef.current
    const t = { id, type: "info", ...(typeof opts === "string" ? { sub: opts } : opts) }
    setToasts(prev => [...prev, t])
    setTimeout(() => {
      setToasts(prev => prev.map(x => x.id === id ? { ...x, out: true } : x))
      setTimeout(() => setToasts(prev => prev.filter(x => x.id !== id)), 260)
    }, t.duration || 2600)
  }, [])

  return (
    <StoreCtx.Provider value={{
      cart, addToCart, setQty, removeLine, clearCart, cartCount, subtotal,
      toasts, toast,
    }}>
      {children}
    </StoreCtx.Provider>
  )
}
