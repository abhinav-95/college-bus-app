// ─────────────────────────────────────────────
//  src/components/StudentView.jsx
//  Main view that students see — bus routes,
//  timings, stops, and active alerts.
// ─────────────────────────────────────────────

import { useState } from "react";
import { getNextTrip, getTripStatus } from "../data/busData";

// ── StopsTrail: shows the stops as a visual trail ──
function StopsTrail({ stops }) {
  return (
    <div className="stops-trail">
      {stops.map((stop, i) => (
        <span key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span
            className={`stop-dot ${i === 0 ? "first" : i === stops.length - 1 ? "last" : ""}`}
          />
          <span className="stop-label">{stop}</span>
          {i < stops.length - 1 && <span className="stop-dash" />}
        </span>
      ))}
    </div>
  );
}

// ── RouteCard: one card per bus route ──
function RouteCard({ route }) {
  const [expanded, setExpanded] = useState(false);
  const nextTrip = getNextTrip(route.times);

  return (
    <div className="card" style={{ cursor: "pointer" }} onClick={() => setExpanded(!expanded)}>
      <div className="route-header">
        <div>
          <div className="route-name">{route.name}</div>
          <div className="route-meta">
            {route.times.length} trips/day · {route.stops.length} stops
          </div>
        </div>
        <span className={`badge badge-${route.status}`}>
          {route.status === "active" ? "Running" : "Inactive"}
        </span>
      </div>

      {/* Next trip highlight */}
      {nextTrip && route.status === "active" && (
        <>
          <div className="next-label">🕐 Next departure</div>
          <div
            className="time-chip next-trip"
            style={{ display: "inline-block", marginBottom: 12 }}
          >
            {nextTrip}
          </div>
        </>
      )}

      {/* All timings (shown when expanded) */}
      {expanded && (
        <>
          <div className="section-label" style={{ marginTop: 8 }}>All timings</div>
          <div className="time-grid">
            {route.times.map((time, i) => {
              const status = getTripStatus(time, nextTrip);
              return (
                <div
                  key={i}
                  className={`time-chip ${status === "next" ? "next-trip" : status === "past" ? "past" : ""}`}
                >
                  {time}
                </div>
              );
            })}
          </div>

          <div className="section-label">Stops</div>
          <StopsTrail stops={route.stops} />
        </>
      )}

      {/* Tap to expand hint */}
      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 10, textAlign: "right" }}>
        {expanded ? "Tap to collapse ▲" : "Tap to see all timings ▼"}
      </div>
    </div>
  );
}

// ── AlertBanner: warning strip for delays or cancellations ──
function AlertBanner({ alert }) {
  const typeClass = alert.type === "delay" ? "warn" : alert.type === "cancellation" ? "danger" : "info";
  return (
    <div className={`alert-banner ${typeClass}`}>
      <span>⚠</span>
      <div>
        <strong>{alert.route}</strong> — {alert.message}
      </div>
    </div>
  );
}

// ── Main StudentView component ──
export default function StudentView({ routes, alerts }) {
  const [search, setSearch] = useState("");

  // Filter routes based on search input
  const filteredRoutes = routes.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.stops.some((s) => s.toLowerCase().includes(search.toLowerCase()))
  );

  // Only show active alerts (delays and cancellations)
  const activeAlerts = alerts.filter(
    (a) => a.type === "delay" || a.type === "cancellation"
  );

  return (
    <div>
      {/* Active alerts at the top */}
      {activeAlerts.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          {activeAlerts.map((alert) => (
            <AlertBanner key={alert.id} alert={alert} />
          ))}
        </div>
      )}

      {/* Search bar */}
      <input
        className="search-bar"
        type="text"
        placeholder="Search route or stop name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Route list */}
      <div className="section-label">Today's schedules</div>

      {filteredRoutes.length === 0 ? (
        <div className="empty">No routes found for "{search}"</div>
      ) : (
        filteredRoutes.map((route) => (
          <RouteCard key={route.id} route={route} />
        ))
      )}
    </div>
  );
}
