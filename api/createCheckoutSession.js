import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export async function createCheckoutSession(req, res) {
  const { amount, donationType, frequency } = req.body

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: `Donation – ${donationType} (${frequency})`,
          },
          unit_amount: amount * 100,
        },
        quantity: 1,
      },
    ],
    success_url: "http://localhost:3000/success",
    cancel_url: "http://localhost:3000/cancel",
  })

  res.json({ checkoutUrl: session.url })
}
