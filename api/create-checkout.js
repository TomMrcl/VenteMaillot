import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).end('Method Not Allowed')
  }

  const { lines, orderId, shipping } = req.body
  const origin = req.headers.origin || `https://${req.headers.host}`

  const lineItems = lines.map(l => ({
    price_data: {
      currency: 'eur',
      product_data: { name: `${l.name} · Taille ${l.size}` },
      unit_amount: Math.round(l.price * 100),
    },
    quantity: l.qty,
  }))

  if (shipping > 0) {
    lineItems.push({
      price_data: {
        currency: 'eur',
        product_data: { name: 'Livraison standard' },
        unit_amount: Math.round(shipping * 100),
      },
      quantity: 1,
    })
  }

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${origin}/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/panier`,
      metadata: { orderId },
      locale: 'fr',
    })

    res.json({ url: session.url })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
