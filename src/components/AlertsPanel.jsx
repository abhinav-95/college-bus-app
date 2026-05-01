// ─────────────────────────────────────────────
//  src/components/AlertsPanel.jsx
//  Admin can send alerts (delays, cancellations)
//  that students see on the Student View.
// ─────────────────────────────────────────────

import { useState } from "react";

const emptyForm = { message: "", type: "delay", route: "" };

// Badge colors per alert type
const typeBadge = {
  delay:        "badge-delay",
  cancellation: "badge-cancel",
  update:       "badge-update",
};

export default function AlertsPanel({ routes, alerts, onSendAlert }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const handleSend = () => {
    if (!form.message.trim()) return setError("Please enter an alert message.");
    if (routes.length === 0) return setError("No routes exist yet. Add a route first.");

    const selectedRoute = form.route || routes[0]?.name;
    const now = new Date();
    const hours = now.getHours();
    const mins = String(now.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    const h = hours % 12 || 12;

    const newAlert = {
      id: Date.now(),
      message: form.message.trim(),
      type: form.type,
      route: selectedRoute,
      time: `Today, ${h}:${mins} ${ampm}`,
    };

    onSendAlert(newAlert);
    setForm(emptyForm);
  };

  return (
    <div>
      {/* ── Send new alert ── */}
      <div className="section-label">Send alert to students</div>
      <div className="form-card">
        <div className="form-group" style={{ marginBottom: 14 }}>
          <label>Alert message</label>
          <input
            type="text"
            placeholder="e.g. Route 1 delayed by 15 mins due to rain"
            value={form.message}
            onChange={(e) => handleChange("message", e.target.value)}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Alert type</label>
            <select value={form.type} onChange={(e) => handleChange("type", e.target.value)}>
              <option value="delay">Delay</option>
              <option value="cancellation">Cancellation</option>
              <option value="update">General update</option>
            </select>
          </div>
          <div className="form-group">
            <label>Related route</label>
            <select
              value={form.route}
              onChange={(e) => handleChange("route", e.target.value)}
            >
              {routes.length === 0 ? (
                <option>No routes yet</option>
              ) : (
                routes.map((r) => (
                  <option key={r.id} value={r.name}>{r.name}</option>
                ))
              )}
            </select>
          </div>
        </div>

        {error && (
          <div style={{ color: "var(--danger)", fontSize: 13, marginBottom: 10 }}>
            ⚠ {error}
          </div>
        )}

        <button className="btn btn-primary" onClick={handleSend}>
          Send alert
        </button>
      </div>

      {/* ── Alert history ── */}
      <div className="section-label">Alert history ({alerts.length})</div>
      <div className="card" style={{ padding: "4px 20px" }}>
        {alerts.length === 0 ? (
          <div className="empty">No alerts sent yet.</div>
        ) : (
          [...alerts].reverse().map((alert) => (
            <div className="alert-item" key={alert.id}>
              <div>
                <div className="alert-msg">{alert.message}</div>
                <div className="alert-meta">
                  {alert.route} · {alert.time}
                </div>
              </div>
              <span className={`badge ${typeBadge[alert.type] || "badge-update"}`}>
                {alert.type}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
