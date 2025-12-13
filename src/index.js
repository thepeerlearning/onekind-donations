import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App.js"
import CancelPage from "./CancelPage.js"
import "./index.css"
import reportWebVitals from "./reportWebVitals.js"
import SuccessPage from "./SuccessPage.js"

const root = ReactDOM.createRoot(document.getElementById("root"))

// Tiny manual router based on the current path
const path = window.location.pathname

let PageComponent = App
if (path === "/success") {
  PageComponent = SuccessPage
} else if (path === "/cancel") {
  PageComponent = CancelPage
}

root.render(
  <React.StrictMode>
    <PageComponent />
  </React.StrictMode>
)

reportWebVitals()
