# OneKind Donations 💖

A simple, beginner-friendly **React donation app** that integrates with **Stripe Checkout** (test mode) and is designed as a teaching project for students who already know basic HTML, CSS, JavaScript, and React.

The app demonstrates:

- Clean, modern form UI
- React state management with hooks
- Calling a backend API
- Safe Stripe integration (secret key only on the backend)

---

## ✨ Features

### UI & Layout

- Two-panel layout inside a centered card:
  - **Left panel**
    - Background image of two women holding a box (`donations-bg.png`)
    - Warm overlay color: `#463918CC`
    - Responsive headline text:
      > A small gift today saves a life tomorrow
  - **Right panel**
    - Donation form and buttons
- App centered using `.app-wrapper` with `min-height: 100vh`
- Body background:
  - Full-screen image with a soft gradient and blur
- **Primary font**: Inter (via Google Fonts)
- **Primary color**: `#FF475D`

### Form

- **Title**: `OneKind Donations` (35px, 900 weight)
- **Subtitle**: Soft explanatory text in `#828282`
- **Select – “Choose a donation type”**
  - Custom styled `<select>` with:
    - Background: `#F4F4F4`
    - Rounded corners
    - Custom SVG arrow icon on the right
- **Donation amount**
  - Radio buttons for preset amounts (e.g. `$50`, `$100`, `$150`)
  - Custom radio styles:
    - Outer circle: 28×28px, black border
    - Inner circle: 16×16px, filled `#FF475D` when checked
- **Custom amount**
  - Underlined text link: `Enter a custom donation amount`
  - Text color: `#FF475D`
  - When clicked, shows a number field:
    - Minimum: 0
    - No spinner arrows
- **Donation frequency**
  - Options: `One-time`, `Monthly`, `Yearly`
  - Pills:
    - Non-active: background `#F4F4F4`
    - Active: background `#FF475D33`
  - Responsive: row on desktop, stacked full-width on mobile

### Buttons & Feedback

- **Proceed to Checkout** button
  - Background: `#FF475D`
  - Width: `218.5px`, height: `54px`
  - Border radius: `6px`
  - Font size: `18px`
- **Clear** button
  - Transparent white with `#FF475D` border
  - Same size as checkout button
- On mobile:
  - Buttons become full-width
  - Checkout appears above Clear
- **Status message** under the form:
  - Shows validation errors
  - Shows payment connection progress or error
- On successful Stripe session creation:
  - Form is cleared
  - User is redirected to Stripe Checkout

---

## 🧠 Learning Objectives

This project is ideal for teaching:

- React functional components + hooks (`useState`)
- Controlled inputs and form validation
- Custom UI styling (select arrow, radio buttons, responsive layout)
- API flow:
  - Frontend (React) → Backend (Node/Express) → Stripe
- Security best practice:
  - Stripe **secret key** is on the backend only
  - Frontend never sees `sk_test_...`

---

## 🛠 Tech Stack

- **Frontend**
  - React (Create React App)
  - Plain CSS (`App.css`)
  - Inter font via Google Fonts
- **Backend**
  - Node.js + Express
  - Stripe Node SDK
  - cors
  - dotenv

---

## 📂 Project Structure

```bash
onekind-donations/
├── public/
│   ├── index.html          # Root HTML, loads Inter font
│   └── ...
├── src/
│   ├── App.js              # OneKindDonations React component
│   ├── App.css             # Donation UI styles
│   ├── index.js            # React entry point
│   ├── index.css           # Global/reset styles (optional)
│   └── assets/
│       └── donations-bg.png  # Background image (two women with box)
├── server.js               # Node/Express Stripe backend
├── .env                    # STRIPE_SECRET_KEY lives here (git-ignored)
├── package.json
└── README.md
```
