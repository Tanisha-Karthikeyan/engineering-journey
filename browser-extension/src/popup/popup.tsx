import { useEffect, useState } from "react";
import { MESSAGE_TYPES } from "@/constants";
import { sendToServiceWorker } from "@/messaging/sender";
import type { ExtensionStatus } from "@/types";
import { createLogger } from "@/utils/logger";
import "./popup.css";

const logger = createLogger("Popup");

export function Popup() {
  const [status, setStatus] = useState<ExtensionStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStatus();
    // Reload status every 2 seconds
    const interval = setInterval(loadStatus, 2000);
    return () => clearInterval(interval);
  }, []);

  async function loadStatus() {
    try {
      const response = await sendToServiceWorker({
        type: MESSAGE_TYPES.REQUEST_STATUS,
      });
      setStatus(response);
      setLoading(false);
    } catch (error) {
      logger.error("Failed to load status", error);
      setLoading(false);
    }
  }

  async function toggleCapture() {
    if (!status) return;

    try {
      await sendToServiceWorker({
        type: MESSAGE_TYPES.TOGGLE_CAPTURE,
        payload: { enabled: !status.isCapturing },
      });
      // Reload status after toggle
      await loadStatus();
    } catch (error) {
      logger.error("Failed to toggle capture", error);
    }
  }

  async function clearSubmissions() {
    if (!window.confirm("Clear all submissions? This cannot be undone.")) {
      return;
    }

    try {
      await sendToServiceWorker({
        type: MESSAGE_TYPES.CLEAR_SUBMISSIONS,
      });
      // Reload status after clear
      await loadStatus();
    } catch (error) {
      logger.error("Failed to clear submissions", error);
    }
  }

  if (loading) {
    return (
      <div className="popup-container">
        <div className="loading">Loading your capture status…</div>
      </div>
    );
  }

  if (!status) {
    return (
      <div className="popup-container">
        <div className="error">Failed to load status</div>
      </div>
    );
  }

  const syncStatusColor =
    {
      local: "#fbbf24",
      syncing: "#60a5fa",
      synced: "#4ade80",
      failed: "#f87171",
    }[status.syncStatus] || "#9ca3af";

  return (
    <div className="popup-container">
      <div className="popup-shell">
        <div className="hero">
          <div className="brand-block">
            <div className="brand-badge">⚙️</div>
            <div className="brand-copy">
              <h1>Engineering Journey</h1>
              <p className="subtitle">Auto-capture your progress</p>
            </div>
          </div>
          <div
            className={`status-pill ${status.isCapturing ? "status-pill-active" : "status-pill-inactive"}`}
          >
            {status.isCapturing ? "Live" : "Paused"}
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Capture</span>
            <span
              className={`stat-value ${status.isCapturing ? "accent" : ""}`}
            >
              {status.isCapturing ? "Active" : "Inactive"}
            </span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Submissions</span>
            <span className="stat-value">{status.submissionCount}</span>
          </div>
          <div className="stat-card wide">
            <span className="stat-label">Sync</span>
            <span className="stat-value" style={{ color: syncStatusColor }}>
              {status.syncStatus}
            </span>
          </div>
        </div>

        {status.lastSubmission && (
          <div className="last-submission">
            <h3>Latest Submission</h3>
            <p className="submission-title">{status.lastSubmission.title}</p>
            <p className="submission-meta">
              {status.lastSubmission.platform} •{" "}
              {new Date(status.lastSubmission.timestamp).toLocaleDateString()}
            </p>
          </div>
        )}

        <div className="actions">
          <button
            className={`btn ${status.isCapturing ? "btn-danger" : "btn-success"}`}
            onClick={toggleCapture}
          >
            {status.isCapturing ? "Pause Capture" : "Resume Capture"}
          </button>

          <button className="btn btn-secondary" onClick={clearSubmissions}>
            Clear All
          </button>
        </div>

        <div className="footer">
          <p>Phase 5: Browser Extension Foundation</p>
        </div>
      </div>
    </div>
  );
}
