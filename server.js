// server.js
import express from "express"
import cors from "cors"
import "dotenv/config"
import { createCheckoutSession } from "./api/createCheckoutSession.js"

const app = express()
const port = process.env.PORT || 4242

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.send("Stripe backend is running 🚀")
})

app.post("/api/create-checkout-session", createCheckoutSession)

app.listen(port, () => {
  console.log(`Stripe server listening at http://localhost:${port}`)
})
