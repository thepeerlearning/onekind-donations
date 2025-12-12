// server.js
import express from "express"
import cors from "cors"
import Stripe from "stripe"
import "dotenv/config" // to load .env

const app = express()
const port = process.env.PORT || 4242

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16",
})

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.send("Stripe backend is running 🚀")
})

app.post("/api/create-checkout-session", async (req, res) => {
  try {
    const { amount, donationType, frequency, currency } = req.body

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: "Invalid amount" })
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: currency || "usd",
            product_data: {
              name: `Donation – ${donationType || "General"} (${frequency})`,
            },
            unit_amount: Math.round(amount * 100),
          },
          quantity: 1,
        },
      ],
      success_url: "http://localhost:3000/success",
      cancel_url: "http://localhost:3000/cancel",
    })

    return res.json({ checkoutUrl: session.url })
  } catch (err) {
    console.error("Stripe error:", err)
    return res.status(500).json({ error: "Unable to create checkout session" })
  }
})

app.listen(port, () => {
  console.log(`Stripe server listening at http://localhost:${port}`)
})
