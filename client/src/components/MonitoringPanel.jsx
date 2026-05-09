export function MonitoringPanel({ status, alerts, tabSwitchCount, fullscreenWarnings, blockedActions, facePresent, multipleFaces, lookingAway }) {
  return (
    <aside className="card monitoring-panel">
      <div className="card-head compact">
        <div>
          <p className="eyebrow">Monitoring</p>
          <h3>{status}</h3>
        </div>
        <span className={`status-chip ${facePresent ? "ok" : "warning"}`}>{facePresent ? "Camera okay" : "Review"}</span>
      </div>

      <div className="monitoring-stats">
        <div>
          <strong>{tabSwitchCount}</strong>
          <span>Tab switches</span>
        </div>
        <div>
          <strong>{fullscreenWarnings}</strong>
          <span>Fullscreen exits</span>
        </div>
        <div>
          <strong>{multipleFaces ? 1 : 0}</strong>
          <span>Multiple faces</span>
        </div>
        <div>
          <strong>{lookingAway ? 1 : 0}</strong>
          <span>Looking away</span>
        </div>
      </div>

      <div className="monitoring-media">
        <video id="monitoring-video" ref={null} autoPlay muted playsInline />
      </div>

      <div className="alert-stack">
        {alerts.slice(-4).map((alert) => (
          <div key={alert} className="alert-chip">
            {alert}
          </div>
        ))}
        {blockedActions.slice(-4).map((action, index) => (
          <div key={`${action}-${index}`} className="alert-chip muted">
            {action}
          </div>
        ))}
      </div>
    </aside>
  );
}
