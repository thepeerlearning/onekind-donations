import "./index.css"

function SuccessPage() {
  const handleGoHome = () => {
    window.location.href = "/"
  }

  return (
    <div className="app-wrapper">
      <div className="status-card">
        <div className="status-icon status-icon-success">✓</div>
        <h1 className="status-title">Thank you for your donation!</h1>
        <p className="status-text">
          Your payment was successful. Your kindness is helping change lives.
          You can safely close this page or return home to make another
          donation.
        </p>
        <button className="status-button" onClick={handleGoHome}>
          Back to OneKind Donations
        </button>
      </div>
    </div>
  )
}

export default SuccessPage
