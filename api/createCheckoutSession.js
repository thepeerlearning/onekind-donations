import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16",
})

const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000"

export async function createCheckoutSession(req, res) {
  if (req.method && req.method !== "POST") {
    res.status(405).json({ error: "Method Not Allowed" })
    return
  }

  try {
    const { amount, donationType, frequency, currency } = req.body

    const numericAmount = Number(amount)

    if (!numericAmount || numericAmount <= 0) {
      return res.status(400).json({ error: "Invalid amount" })
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: currency || "usd",
            product_data: {
              name: `Donation – ${donationType || "General"} (${frequency})`,
            },
            unit_amount: Math.round(numericAmount * 100),
          },
          quantity: 1,
        },
      ],
      success_url: `${FRONTEND_URL}/success`,
      cancel_url: `${FRONTEND_URL}/cancel`,
    })

    res.json({ checkoutUrl: session.url })
  } catch (err) {
    console.error("Stripe error:", err)
    res.status(500).json({ error: "Unable to create checkout session" })
  }
}
