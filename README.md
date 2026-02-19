# FinFlow – Personal Finance Tracker

A full-stack React + Firebase fintech dashboard built for the Personal Finance Tracker assignment.

## Tech Stack
- **React 18** (Vite)
- **Firebase 10** – Realtime Database + Authentication
- **Recharts** – Analytics charts
- **CSS Modules** – Scoped styling

## Features
- ✅ Firebase Email/Password Authentication (Login + Signup)
- ✅ Firebase Realtime Database (per-user data)
- ✅ Add / Edit / Delete transactions
- ✅ Summary cards: Balance, Income, Expenses
- ✅ Search + filter by category, type, sort
- ✅ Analytics: Pie chart (expense breakdown) + Bar chart (monthly income vs expense)
- ✅ Dark / Light mode toggle
- ✅ Fully responsive (mobile-first)
- ✅ Toast notifications

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Firebase
Go to [Firebase Console](https://console.firebase.google.com/) → Your Project → Project Settings → Your Apps → Web App

Copy your config and update `src/firebase.js`:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "pepproject-c003c.firebaseapp.com",
  databaseURL: "https://pepproject-c003c-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "pepproject-c003c",
  storageBucket: "pepproject-c003c.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 3. Enable Firebase Services
In Firebase Console:
- **Authentication** → Sign-in method → Enable **Email/Password**
- **Realtime Database** → Already set up at your URL → Set rules:

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

### 4. Run the app
```bash
npm run dev
```

### 5. Build for production
```bash
npm run build
```

## Project Structure
```
src/
├── components/
│   ├── Navbar.jsx / .module.css
│   ├── SummaryCards.jsx / .module.css
│   ├── TransactionList.jsx / .module.css
│   ├── TransactionModal.jsx / .module.css
│   ├── Analytics.jsx / .module.css
│   └── Toast.jsx / .module.css
├── context/
│   └── AuthContext.jsx
├── hooks/
│   └── useTransactions.js
├── pages/
│   ├── AuthPage.jsx / .module.css
│   └── Dashboard.jsx / .module.css
├── styles/
│   └── global.css
├── utils/
│   └── helpers.js
├── firebase.js
├── App.jsx
└── main.jsx
```

## Deployment (Vercel / Netlify)
```bash
npm run build
# Deploy the `dist/` folder
```
