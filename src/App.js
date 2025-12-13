import { useState } from "react"

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:4242"

function OneKindDonations() {
  const [donationType, setDonationType] = useState("Health")
  const [amountOption, setAmountOption] = useState("100")
  const [customAmount, setCustomAmount] = useState("")
  const [frequency, setFrequency] = useState("monthly")
  const [isProcessing, setIsProcessing] = useState(false)
  const [status, setStatus] = useState("")

  const isSuccessPage =
    typeof window !== "undefined" && window.location.pathname === "/success"

  const handleClear = () => {
    setDonationType("Health")
    setAmountOption("100")
    setCustomAmount("")
    setFrequency("monthly")
    setStatus("")
  }

  const handleStripeCheckout = async (payload) => {
    setIsProcessing(true)
    setStatus("Connecting to payment provider…")

    try {
      const res = await fetch(`${API_BASE_URL}/api/create-checkout-session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        console.error("Backend error:", errorData)
        setStatus("❌ Could not start payment. Please try again.")
        return
      }

      const data = await res.json()

      if (data.checkoutUrl) {
        handleClear()
        window.location.href = data.checkoutUrl
      } else {
        setStatus("❌ sNo checkout URL returned from server.")
      }
    } catch (error) {
      console.error("Stripe call failed:", error)
      setStatus("❌ Something went wrong. Please try again.")
    } finally {
      setIsProcessing(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus("")

    const finalAmount =
      amountOption === "custom"
        ? Number(customAmount || 0)
        : Number(amountOption)

    if (!finalAmount || finalAmount <= 0) {
      setStatus(
        "❌ Please choose a donation amount or enter a valid custom amount."
      )
      return
    }

    const payload = {
      donationType,
      amount: finalAmount,
      frequency,
    }

    handleStripeCheckout(payload)
  }

  // SUCCESS PAGE VIEW
  if (isSuccessPage) {
    return (
      <div className="app-wrapper">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h1 className="success-title">Thank you for your donation!</h1>
          <p className="success-text">
            Your payment was successful. Your kindness is helping to change
            lives. You can safely close this page or go back to make another
            donation.
          </p>
          <button
            className="success-button"
            onClick={() => {
              window.location.href = "/"
            }}
          >
            Back to OneKind Donations
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app-wrapper">
      <div className="donation-card">
        {/* LEFT PANEL */}
        <div className="left-panel">
          <div className="left-overlay-text">
            <p>
              A small gift
              <br />
              today saves a
              <br />
              life tomorrow.
            </p>
          </div>
        </div>

        {/* RIGHT PANEL / FORM */}
        <div className="right-panel">
          <div>
            <h1 className="app-title">OneKind Donations</h1>
            <p className="app-subtitle">
              Every act of kindness matters. Your gift today becomes hope
              tomorrow. Please complete the form below.
            </p>
          </div>

          <form className="donation-form" onSubmit={handleSubmit}>
            {/* Donation type */}
            <div className="form-group">
              <label htmlFor="donation-type" className="form-label">
                Choose a donation type
              </label>

              <div className="select-wrapper">
                <select
                  id="donation-type"
                  className="donation-select"
                  value={donationType}
                  onChange={(e) => setDonationType(e.target.value)}
                >
                  <option value="Health">Health</option>
                  <option value="Education">Education</option>
                  <option value="Food & Shelter">Food &amp; Shelter</option>
                  <option value="Emergency Relief">Emergency Relief</option>
                </select>

                {/* Custom arrow */}
                <span className="select-arrow" aria-hidden="true">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.3412 9.7475L2.1447 4.95075C1.64945 4.38638 2.05195 3.5 2.80357 3.5H11.1966C11.3648 3.49986 11.5295 3.5482 11.6709 3.63925C11.8124 3.73029 11.9246 3.86018 11.9941 4.01336C12.0636 4.16653 12.0875 4.3365 12.0629 4.50291C12.0383 4.66931 11.9663 4.8251 11.8554 4.95163L7.65895 9.74663C7.57682 9.84061 7.47553 9.91593 7.36189 9.96755C7.24825 10.0192 7.12488 10.0459 7.00007 10.0459C6.87526 10.0459 6.75189 10.0192 6.63825 9.96755C6.52461 9.91593 6.42332 9.84061 6.3412 9.74663V9.7475Z"
                      fill="#333333"
                    />
                  </svg>
                </span>
              </div>
            </div>

            {/* Donation amount */}
            <div className="form-group">
              <p className="form-group-label">Choose a donation amount</p>
              <div className="form-group-col">
                <div className="radio-row">
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="donation-amount"
                      value="50"
                      checked={amountOption === "50"}
                      onChange={(e) => setAmountOption(e.target.value)}
                    />
                    <span>$50</span>
                  </label>

                  <label className="radio-option">
                    <input
                      type="radio"
                      name="donation-amount"
                      value="100"
                      checked={amountOption === "100"}
                      onChange={(e) => setAmountOption(e.target.value)}
                    />
                    <span>$100</span>
                  </label>

                  <label className="radio-option">
                    <input
                      type="radio"
                      name="donation-amount"
                      value="150"
                      checked={amountOption === "150"}
                      onChange={(e) => setAmountOption(e.target.value)}
                    />
                    <span>$150</span>
                  </label>
                </div>

                {/* Custom amount */}
                <div className="radio-custom">
                  <span
                    className={`custom-amount-link ${
                      amountOption === "custom" ? "active" : ""
                    }`}
                    onClick={() => setAmountOption("custom")}
                  >
                    Enter a custom donation amount
                  </span>

                  {amountOption === "custom" && (
                    <input
                      type="number"
                      className="custom-amount-input"
                      placeholder="$ Enter amount"
                      min={1}
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Donation frequency */}
            <div className="form-group">
              <p className="form-group-label">Choose a donation frequency</p>
              <div className="frequency-row">
                <label
                  className={`radio-pill ${
                    frequency === "one-time" ? "active" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="frequency"
                    value="one-time"
                    checked={frequency === "one-time"}
                    onChange={(e) => setFrequency(e.target.value)}
                  />
                  <span>One-time</span>
                </label>

                <label
                  className={`radio-pill ${
                    frequency === "monthly" ? "active" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="frequency"
                    value="monthly"
                    checked={frequency === "monthly"}
                    onChange={(e) => setFrequency(e.target.value)}
                  />
                  <span>Monthly</span>
                </label>
              </div>
            </div>

            {/* Buttons */}
            <div className="button-row">
              <button
                type="button"
                className="btn btn-clear"
                onClick={handleClear}
                disabled={isProcessing}
              >
                Clear
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isProcessing}
              >
                {isProcessing ? "Processing..." : "Proceed to Checkout"}
              </button>
            </div>

            {/* Status message */}
            {status && (
              <p
                className={`status-message ${
                  status.startsWith("❌") ? "error" : ""
                }`}
              >
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}

export default OneKindDonations
