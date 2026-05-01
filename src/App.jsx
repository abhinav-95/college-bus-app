// ─────────────────────────────────────────────
//  src/App.jsx
//  Root component — manages all app state and
//  renders the correct tab based on user choice.
// ─────────────────────────────────────────────

import { useState } from "react";
import Navbar from "./components/Navbar";
import StudentView from "./components/StudentView";
import AdminPanel from "./components/AdminPanel";
import AlertsPanel from "./components/AlertsPanel";
import { initialRoutes, initialAlerts } from "./data/busData";

const TABS = ["Student view", "Admin panel", "Alerts"];

export default function App() {
  // ── App state ──────────────────────────────
  const [activeTab, setActiveTab] = useState("Student view");
  const [routes, setRoutes]       = useState(initialRoutes);
  const [alerts, setAlerts]       = useState(initialAlerts);

  // ── Route actions ──────────────────────────
  const addRoute = (newRoute) => {
    setRoutes((prev) => [...prev, newRoute]);
  };

  const deleteRoute = (id) => {
    setRoutes((prev) => prev.filter((r) => r.id !== id));
  };

  // ── Alert actions ──────────────────────────
  const sendAlert = (newAlert) => {
    setAlerts((prev) => [...prev, newAlert]);
  };

  // Count active warnings/cancellations for the navbar badge
  const activeAlertCount = alerts.filter(
    (a) => a.type === "delay" || a.type === "cancellation"
  ).length;

  return (
    <>
      {/* ── Top navigation bar ── */}
      <Navbar alertCount={activeAlertCount} />

      <div className="app-shell">
        {/* ── Tab switcher ── */}
        <div className="tabs">
          {TABS.map((tab) => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ── Tab content ── */}
        {activeTab === "Student view" && (
          <StudentView routes={routes} alerts={alerts} />
        )}

        {activeTab === "Admin panel" && (
          <AdminPanel
            routes={routes}
            onAddRoute={addRoute}
            onDeleteRoute={deleteRoute}
          />
        )}

        {activeTab === "Alerts" && (
          <AlertsPanel
            routes={routes}
            alerts={alerts}
            onSendAlert={sendAlert}
          />
        )}
      </div>
    </>
  );
}
