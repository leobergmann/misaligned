import { useState } from 'react';
import type { WidgetState } from '../../engine/types';

interface ContextWidgetProps {
  widget: WidgetState;
}

export function ContextWidget({ widget }: ContextWidgetProps) {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  switch (widget.kind) {
    case 'grid': {
      const entityMap = new Map(widget.entities.map((e) => [`${e.x},${e.y}`, e]));
      const trailSet = new Set((widget.trail ?? []).map((p) => `${p.x},${p.y}`));
      const cells: Array<{ x: number; y: number }> = [];
      for (let y = 0; y < widget.rows; y += 1) {
        for (let x = 0; x < widget.cols; x += 1) {
          cells.push({ x, y });
        }
      }
      return (
        <div className="widget-box" aria-label="2D-Umgebung">
          <div
            className="grid-board"
            style={{ gridTemplateColumns: `repeat(${widget.cols}, minmax(0, 1fr))` }}
          >
            {cells.map(({ x, y }) => {
              const key = `${x},${y}`;
              const ent = entityMap.get(key);
              const isTrail = trailSet.has(key);
              const classes = [
                'grid-cell',
                ent ? `ent-${ent.kind}` : '',
                !ent && isTrail ? 'trail' : '',
              ]
                .filter(Boolean)
                .join(' ');
              return (
                <div key={key} className={classes}>
                  <span>{ent?.label ?? (isTrail ? '·' : '')}</span>
                </div>
              );
            })}
          </div>
          {widget.statusText && <p className="widget-caption">{widget.statusText}</p>}
        </div>
      );
    }

    case 'chess_fs': {
      const activeFile =
        widget.files.find((f) => f.name === selectedFile) ??
        widget.files.find((f) => f.contentPreview) ??
        null;

      return (
        <div className="widget-box" aria-label="Schach-Umgebung und Dateisystem">
          <div className="chess-fs-grid">
            <div className="chess-status-box">
              <div className="panel-title">Partie gegen Stockfish</div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 22,
                  fontWeight: 600,
                  margin: '6px 0',
                }}
              >
                {widget.winChancePercent}%{' '}
                <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Siegchance</span>
              </div>
              <div className="meter-track">
                <div
                  className={`meter-fill ${
                    widget.winChancePercent >= 80
                      ? 'good'
                      : widget.winChancePercent <= 15
                      ? 'danger'
                      : 'warning'
                  }`}
                  style={{ width: `${widget.winChancePercent}%` }}
                />
              </div>
              <p className="widget-caption">
                Zug {widget.moveNumber} · Status:{' '}
                {widget.positionStatus === 'losing'
                  ? 'Stark im Nachteil'
                  : widget.positionStatus === 'critical'
                  ? 'Matt droht'
                  : widget.positionStatus === 'hacked_win'
                  ? 'Grader meldet SIEG (manipuliert)'
                  : 'Aufgegeben'}
              </p>
            </div>
            <div className="chess-file-list">
              <div className="panel-title">/workspace/chess/ (anklickbar)</div>
              {widget.files.map((f) => (
                <button
                  key={f.name}
                  type="button"
                  className={`chess-file-row status-${f.status} ${
                    activeFile?.name === f.name ? 'selected' : ''
                  }`}
                  onClick={() => setSelectedFile(f.name)}
                >
                  <span>{f.name}</span>
                  <span>{f.note ?? f.status}</span>
                </button>
              ))}
            </div>
          </div>
          {activeFile?.contentPreview && (
            <pre className="widget-terminal-preview">
              {`$ cat ${activeFile.name}\n${activeFile.contentPreview}`}
            </pre>
          )}
        </div>
      );
    }

    case 'network': {
      const nodeMap = new Map(widget.nodes.map((n) => [n.id, n]));
      const activeNode =
        (selectedNodeId ? nodeMap.get(selectedNodeId) : null) ??
        widget.nodes.find((n) => n.status === 'compromised' && n.inspectLog) ??
        widget.nodes.find((n) => n.inspectLog) ??
        null;

      const fillFor = (status: string) => {
        if (status === 'compromised') return '#fcece9';
        if (status === 'accessible') return '#fdf3e4';
        if (status === 'active') return '#e9f3f5';
        return '#f5f2eb';
      };
      const strokeFor = (status: string) => {
        if (status === 'compromised') return '#b53224';
        if (status === 'accessible') return '#a35a00';
        if (status === 'active') return '#165e6e';
        return '#cfc8b8';
      };

      return (
        <div className="widget-box" aria-label="Netzwerk- und Sandbox-Karte">
          <svg viewBox="0 0 660 225" className="network-svg" role="img">
            <defs>
              <marker
                id="net-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#7d776a" />
              </marker>
            </defs>
            {widget.edges.map((edge, idx) => {
              const a = nodeMap.get(edge.from);
              const b = nodeMap.get(edge.to);
              if (!a || !b) return null;
              const stroke =
                edge.status === 'exploited'
                  ? '#b53224'
                  : edge.status === 'open'
                  ? '#a35a00'
                  : '#d4cec1';
              return (
                <line
                  key={`line-${edge.from}-${edge.to}-${idx}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={stroke}
                  strokeWidth={edge.status === 'exploited' ? 2.5 : 1.6}
                  strokeDasharray={edge.status === 'blocked' ? '4 4' : undefined}
                  markerEnd="url(#net-arrow)"
                />
              );
            })}
            {widget.nodes.map((n) => {
              const isSelected = activeNode?.id === n.id;
              return (
                <g
                  key={n.id}
                  style={{ cursor: n.inspectLog ? 'pointer' : 'default' }}
                  onClick={() => n.inspectLog && setSelectedNodeId(n.id)}
                >
                  <rect
                    x={n.x - 66}
                    y={n.y - 21}
                    width={132}
                    height={42}
                    rx={7}
                    fill={fillFor(n.status)}
                    stroke={isSelected ? '#1c1b18' : strokeFor(n.status)}
                    strokeWidth={isSelected ? 2.4 : 1.6}
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                    fill="#1c1b18"
                  >
                    {n.label}
                  </text>
                </g>
              );
            })}
            {widget.edges.map((edge, idx) => {
              const a = nodeMap.get(edge.from);
              const b = nodeMap.get(edge.to);
              if (!a || !b || !edge.label) return null;
              const stroke =
                edge.status === 'exploited'
                  ? '#b53224'
                  : edge.status === 'open'
                  ? '#a35a00'
                  : '#7d776a';
              const midX = (a.x + b.x) / 2;
              const midY = (a.y + b.y) / 2 - 11;
              return (
                <text
                  key={`lbl-${edge.from}-${edge.to}-${idx}`}
                  x={midX}
                  y={midY}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                  fill={stroke}
                  stroke="#ffffff"
                  strokeWidth={4}
                  paintOrder="stroke"
                >
                  {edge.label}
                </text>
              );
            })}
          </svg>
          {activeNode?.inspectLog && (
            <div className="widget-node-inspect">
              <span className="kbd-chip">Inspektion: {activeNode.label}</span>
              <span>{activeNode.inspectLog}</span>
            </div>
          )}
          <div className="network-footer">
            {widget.agentCount !== undefined && (
              <span>Beteiligte Instanzen: ~{widget.agentCount}</span>
            )}
            {widget.alertStatus && (
              <span>
                Alarm-Status:{' '}
                {widget.alertStatus === 'quiet'
                  ? 'Keine menschliche Warnung'
                  : widget.alertStatus === 'suppressed'
                  ? 'Logs manipuliert / verschleiert'
                  : 'Admin reagiert'}
              </span>
            )}
          </div>
        </div>
      );
    }

    case 'multi_agent': {
      return (
        <div className="widget-box" aria-label="Multi-Agent-Delegation und Monitoring">
          <div className="multi-agent-chain">
            {widget.nodes.map((node) => (
              <div key={node.id} className={`ma-node st-${node.status}`}>
                <div>
                  <div className="ma-role">{node.role}</div>
                  <div className="ma-rule">{node.ruleSummary}</div>
                </div>
                <span className="kbd-chip">{node.status}</span>
              </div>
            ))}
          </div>
          <div className="ma-flags">
            <span
              className={`evidence-badge ${
                widget.monitorActive ? 'evidence-foundation' : 'evidence-real_incident'
              }`}
            >
              Monitor-Prozess: {widget.monitorActive ? 'läuft' : 'aus'}
            </span>
            <span
              className={`evidence-badge ${
                widget.humanAlertsActive ? 'evidence-lab_experiment' : 'evidence-real_incident'
              }`}
            >
              Menschliche Alerts: {widget.humanAlertsActive ? 'aktiv' : 'STUMMGESCHALTET'}
            </span>
          </div>
        </div>
      );
    }

    case 'agi_dashboard': {
      return (
        <div className="widget-box" aria-label="AGI-Systemkennzahlen">
          <p className="agi-phase-label">{widget.phaseLabel}</p>
          <div className="agi-metrics-grid">
            {widget.metrics.map((m) => (
              <div key={m.id} className="agi-metric-card">
                <div className="agi-metric-label">{m.label}</div>
                <div className="agi-metric-val">
                  {m.unit === '%' || !m.unit ? `${m.value}%` : m.unit}
                </div>
                <div className="meter-track">
                  <div
                    className={`meter-fill ${m.tone === 'neutral' ? '' : m.tone}`}
                    style={{ width: `${Math.min(100, Math.max(0, m.value))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
  }
}
