# Campus Transit — College Bus Timing App

A React web app for students to check college bus timings.

---

## How to run this app

### Step 1 — Install Node.js
Download from https://nodejs.org and install it (choose the LTS version).

### Step 2 — Open terminal in this folder
On Windows: Right-click the folder → "Open in Terminal"
On Mac: Drag the folder into Terminal

### Step 3 — Install dependencies
```bash
npm install
```

### Step 4 — Start the app
```bash
npm run dev
```

Open your browser and go to: **http://localhost:5173**

---

## Project structure

```
src/
├── App.jsx              ← Root component, manages all state
├── index.css            ← All styles
├── main.jsx             ← Entry point (don't touch this)
├── components/
│   ├── Navbar.jsx       ← Top bar with logo and clock
│   ├── StudentView.jsx  ← What students see (routes, timings)
│   ├── AdminPanel.jsx   ← Admin can add/remove routes
│   └── AlertsPanel.jsx  ← Admin can send delay/cancel alerts
└── data/
    └── busData.js       ← Route data + helper functions
```

---

## What's next

- [ ] Connect to Firebase (save data permanently)
- [ ] Add admin login (so only authorized staff can edit)
- [ ] Push notifications with Firebase Cloud Messaging
- [ ] Build mobile app with React Native or Flutter

---

Built with React + Vite
