import "./index.css"

function CancelPage() {
  const handleGoHome = () => {
    window.location.href = "/"
  }

  return (
    <div className="app-wrapper">
      <div className="status-card">
        <div className="status-icon status-icon-cancel">!</div>
        <h1 className="status-title">Payment cancelled</h1>
        <p className="status-text">
          Your payment was not completed. If this was a mistake, you can return
          to the donation page and try again whenever you are ready.
        </p>
        <button className="status-button" onClick={handleGoHome}>
          Back to OneKind Donations
        </button>
      </div>
    </div>
  )
}

export default CancelPage
