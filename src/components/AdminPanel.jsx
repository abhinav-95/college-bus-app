// ─────────────────────────────────────────────
//  src/components/AdminPanel.jsx
//  Admin view — add, edit, and remove routes.
//  In the future, this will connect to Firebase
//  so changes are saved permanently.
// ─────────────────────────────────────────────

import { useState } from "react";

// ── Default form state ──
const emptyForm = {
  name: "",
  times: "",   // comma-separated e.g. "7:00 AM, 8:30 AM"
  stops: "",   // comma-separated e.g. "Gate, Town, Junction"
  status: "active",
};

export default function AdminPanel({ routes, onAddRoute, onDeleteRoute }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  // Update a single field in the form
  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError(""); // clear error on input
  };

  // Validate and submit new route
  const handleSubmit = () => {
    if (!form.name.trim()) return setError("Please enter a route name.");
    if (!form.times.trim()) return setError("Please enter at least one departure time.");
    if (!form.stops.trim()) return setError("Please enter at least two stops.");

    const times = form.times.split(",").map((t) => t.trim()).filter(Boolean);
    const stops = form.stops.split(",").map((s) => s.trim()).filter(Boolean);

    if (times.length < 1) return setError("Enter at least one valid time.");
    if (stops.length < 2) return setError("Enter at least two stops.");

    // Build the new route object
    const newRoute = {
      id: Date.now(), // temporary id — Firebase will generate a real one later
      name: form.name.trim(),
      times,
      stops,
      status: form.status,
    };

    onAddRoute(newRoute);
    setForm(emptyForm); // reset form
  };

  // Total trip count across all routes
  const totalTrips = routes.reduce((sum, r) => sum + r.times.length, 0);
  const activeCount = routes.filter((r) => r.status === "active").length;

  return (
    <div>
      {/* ── Stats ── */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-num">{routes.length}</div>
          <div className="stat-lbl">Total routes</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{activeCount}</div>
          <div className="stat-lbl">Active</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{totalTrips}</div>
          <div className="stat-lbl">Daily trips</div>
        </div>
      </div>

      {/* ── Add route form ── */}
      <div className="section-label">Add new route</div>
      <div className="form-card">
        <div className="form-row">
          <div className="form-group">
            <label>Route name</label>
            <input
              type="text"
              placeholder="e.g. Route 5 – Pala Town"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Status</label>
            <select
              value={form.status}
              onChange={(e) => handleChange("status", e.target.value)}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Departure times (comma-separated)</label>
            <input
              type="text"
              placeholder="7:00 AM, 8:30 AM, 4:30 PM"
              value={form.times}
              onChange={(e) => handleChange("times", e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Stops (comma-separated)</label>
            <input
              type="text"
              placeholder="College Gate, Town, Junction"
              value={form.stops}
              onChange={(e) => handleChange("stops", e.target.value)}
            />
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div style={{ color: "var(--danger)", fontSize: 13, marginBottom: 10 }}>
            ⚠ {error}
          </div>
        )}

        <button className="btn btn-primary" onClick={handleSubmit}>
          Save route
        </button>
      </div>

      {/* ── Existing routes ── */}
      <div className="section-label">Existing routes</div>
      <div className="card" style={{ padding: "4px 20px" }}>
        {routes.length === 0 ? (
          <div className="empty">No routes added yet.</div>
        ) : (
          routes.map((route) => (
            <div className="admin-route-row" key={route.id}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{route.name}</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
                  {route.times.length} trips · {route.stops.length} stops ·{" "}
                  <span style={{ color: route.status === "active" ? "var(--success)" : "var(--muted)" }}>
                    {route.status}
                  </span>
                </div>
              </div>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => onDeleteRoute(route.id)}
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
