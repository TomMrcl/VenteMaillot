import { supabase } from './supabase'
import { PRODUCTS as LOCAL_PRODUCTS, ORDERS as LOCAL_ORDERS } from './data'

// ─── Products ──────────────────────────────────────────────────────────────

export async function fetchProducts() {
  if (!supabase) return LOCAL_PRODUCTS
  const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false })
  if (error || !data?.length) return LOCAL_PRODUCTS
  return data.map(toProduct)
}

export async function fetchProduct(id) {
  if (!supabase) return LOCAL_PRODUCTS.find(p => p.id === id) ?? null
  const { data, error } = await supabase.from('products').select('*').eq('id', id).single()
  if (error || !data) return LOCAL_PRODUCTS.find(p => p.id === id) ?? null
  return toProduct(data)
}

// ─── Orders ────────────────────────────────────────────────────────────────

export async function fetchOrders() {
  if (!supabase) return LOCAL_ORDERS
  const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false })
  if (error || !data?.length) return LOCAL_ORDERS
  return data.map(toOrder)
}

export async function saveOrder(order) {
  if (!supabase) return
  await supabase.from('orders').insert([{
    id: order.number,
    customer_email: order.email ?? 'checkout@forzastudio.fr',
    customer_name: order.name ?? null,
    items: order.lines,
    subtotal: order.subtotal,
    shipping: order.shipping,
    total: order.total,
    status: order.status ?? 'Paiement en cours',
  }])
}

export async function advanceOrderStatus(id, currentStatus) {
  const CYCLE = ['En attente', 'Expédiée', 'Livrée']
  const next = CYCLE[(CYCLE.indexOf(currentStatus) + 1) % CYCLE.length]
  if (supabase) await supabase.from('orders').update({ status: next }).eq('id', id)
  return next
}

// ─── Mappers ───────────────────────────────────────────────────────────────

function toProduct(p) {
  return {
    id: p.id,
    name: p.name,
    cat: p.cat,
    price: Number(p.price),
    desc: p.description,
    colors: p.colors ?? [],
    sizes: p.sizes ?? [],
    soldSizes: p.sold_sizes ?? [],
    images: p.images ?? [],
    badge: p.badge ?? null,
    best: p.best ?? false,
    stock: p.stock ?? 0,
    status: p.status ?? 'Actif',
  }
}

function toOrder(o) {
  return {
    id: o.id,
    client: o.customer_name ?? o.customer_email,
    email: o.customer_email,
    date: new Date(o.created_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }),
    items: Array.isArray(o.items) ? o.items.length : 0,
    total: Number(o.total),
    status: o.status,
  }
}
