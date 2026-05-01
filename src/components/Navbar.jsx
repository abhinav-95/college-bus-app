// ─────────────────────────────────────────────
//  src/components/Navbar.jsx
//  Top navigation bar with live clock
// ─────────────────────────────────────────────

import { useState, useEffect } from "react";
import { formatClock } from "../data/busData";

export default function Navbar({ alertCount }) {
  const [clock, setClock] = useState(formatClock());

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setClock(formatClock()), 1000);
    return () => clearInterval(timer); // Cleanup when component unmounts
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* App name */}
        <div className="nav-logo">
          Campus<span>Transit</span>
        </div>

        {/* Right side: clock + alert count */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          {alertCount > 0 && (
            <span
              style={{
                fontSize: "12px",
                background: "#FEE2E2",
                color: "#991B1B",
                padding: "3px 10px",
                borderRadius: "999px",
                fontWeight: 500,
              }}
            >
              {alertCount} alert{alertCount > 1 ? "s" : ""}
            </span>
          )}
          <div className="nav-clock">{clock}</div>
        </div>
      </div>
    </nav>
  );
}
