import { useState } from 'react';
import { ALL_LEVELS, CONCEPT_EDGES, CONCEPT_NODES, LEVEL_BY_ID } from '../../content';
import type { LocaleBundle } from '../../content/i18nTypes';
import { isLevelUnlocked } from '../../engine/storage';
import type { EvidenceLevel, PlayerProgress } from '../../engine/types';

interface ConceptMapViewProps {
  locale: LocaleBundle;
  progress: PlayerProgress;
  initialFocusId?: string;
  onPlayLevel: (levelId: string) => void;
}

const EVIDENCE_COLORS: Record<EvidenceLevel, { fill: string; stroke: string }> = {
  foundation: { fill: 'var(--accent-slate-soft)', stroke: 'var(--accent-slate)' },
  lab_experiment: { fill: 'var(--accent-teal-soft)', stroke: 'var(--accent-teal)' },
  real_incident: { fill: 'var(--accent-crimson-soft)', stroke: 'var(--accent-crimson)' },
  speculative_agi: { fill: 'var(--accent-amber-soft)', stroke: 'var(--accent-amber)' },
};

export function ConceptMapView({
  locale,
  progress,
  initialFocusId,
  onPlayLevel,
}: ConceptMapViewProps) {
  const ui = locale.ui;
  const cmUi = ui.conceptMap;
  const [selectedId, setSelectedId] = useState<string>(initialFocusId ?? 'instrumental_convergence');
  const [filter, setFilter] = useState<EvidenceLevel | 'all'>('all');

  const nodeMap = new Map(CONCEPT_NODES.map((n) => [n.id, n]));
  const selectedNode = nodeMap.get(selectedId) ?? CONCEPT_NODES[0];
  const selectedLoc = locale.concepts[selectedNode.id];

  const incomingEdges = CONCEPT_EDGES.filter((e) => e.to === selectedNode.id);
  const outgoingEdges = CONCEPT_EDGES.filter((e) => e.from === selectedNode.id);

  const evidenceLevels: Array<EvidenceLevel | 'all'> = [
    'all',
    'foundation',
    'lab_experiment',
    'real_incident',
    'speculative_agi',
  ];

  return (
    <div>
      <div className="cmap-header">
        <div>
          <h1>{cmUi.title}</h1>
          <p>{cmUi.subtitle}</p>
        </div>
      </div>

      <div className="cmap-filters" role="group" aria-label={cmUi.filterAll}>
        {evidenceLevels.map((ev) => (
          <button
            key={ev}
            type="button"
            className={`filter-btn ${filter === ev ? 'active' : ''}`}
            onClick={() => setFilter(ev)}
          >
            {ev === 'all' ? cmUi.filterAll : ui.evidence[ev].label}
          </button>
        ))}
      </div>

      <div className="cmap-layout">
        <div className="cmap-canvas-card">
          <svg viewBox="0 0 1030 570" className="cmap-svg" role="img" aria-label={cmUi.title}>
            <defs>
              <marker
                id="cm-arrow"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-muted)" />
              </marker>
              <marker
                id="cm-arrow-active"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-teal)" />
              </marker>
            </defs>

            {/* Causal Edges */}
            {CONCEPT_EDGES.map((edge, idx) => {
              const a = nodeMap.get(edge.from);
              const b = nodeMap.get(edge.to);
              if (!a || !b) return null;
              const touchesSelected = edge.from === selectedNode.id || edge.to === selectedNode.id;
              const dimmed =
                filter !== 'all' && a.evidenceLevel !== filter && b.evidenceLevel !== filter;

              // Shorten line slightly so arrow touches node border cleanly
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const dist = Math.hypot(dx, dy) || 1;
              const padStart = a.importance === 'core' ? 78 : 62;
              const padEnd = b.importance === 'core' ? 86 : 68;
              const x1 = a.x + (dx / dist) * padStart;
              const y1 = a.y + (dy / dist) * (padStart * 0.42);
              const x2 = b.x - (dx / dist) * padEnd;
              const y2 = b.y - (dy / dist) * (padEnd * 0.42);

              return (
                <line
                  key={`${edge.from}-${edge.to}-${idx}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={touchesSelected ? 'var(--accent-teal)' : 'var(--border-strong)'}
                  strokeWidth={touchesSelected ? 2.4 : 1.5}
                  opacity={dimmed ? 0.2 : 1}
                  markerEnd={touchesSelected ? 'url(#cm-arrow-active)' : 'url(#cm-arrow)'}
                />
              );
            })}

            {/* Concept Nodes */}
            {CONCEPT_NODES.map((node) => {
              const loc = locale.concepts[node.id];
              const isCore = node.importance === 'core';
              const isSelected = node.id === selectedNode.id;
              const dimmed = filter !== 'all' && node.evidenceLevel !== filter;
              const palette = EVIDENCE_COLORS[node.evidenceLevel];
              const w = isCore ? 174 : 140;
              const h = isCore ? 62 : 50;
              const doneCount = node.levelIds.filter(
                (lid) => progress.completedLevels[lid]?.completed
              ).length;

              // Split long labels cleanly into max 2 lines
              const words = loc.label.split(' ');
              const line1: string[] = [];
              const line2: string[] = [];
              for (const word of words) {
                if (line1.join(' ').length + word.length < (isCore ? 17 : 15) && line2.length === 0) {
                  line1.push(word);
                } else {
                  line2.push(word);
                }
              }

              return (
                <g
                  key={node.id}
                  className="cmap-node-group"
                  opacity={dimmed ? 0.28 : 1}
                  onClick={() => setSelectedId(node.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                >
                  <rect
                    className="cmap-node-rect"
                    x={node.x - w / 2}
                    y={node.y - h / 2}
                    width={w}
                    height={h}
                    rx={isCore ? 10 : 7}
                    fill={palette.fill}
                    stroke={isSelected ? 'var(--ink-primary)' : palette.stroke}
                    strokeWidth={isSelected ? 2.6 : isCore ? 1.8 : 1.2}
                  />
                  <text
                    x={node.x}
                    y={node.y - (line2.length > 0 ? 7 : -2)}
                    textAnchor="middle"
                    fontSize={isCore ? 11.5 : 10.5}
                    fontWeight={isCore ? 700 : 600}
                    fontFamily="IBM Plex Sans, sans-serif"
                    fill="var(--ink-primary)"
                  >
                    {line1.join(' ')}
                  </text>
                  {line2.length > 0 && (
                    <text
                      x={node.x}
                      y={node.y + 7}
                      textAnchor="middle"
                      fontSize={isCore ? 11.5 : 10.5}
                      fontWeight={isCore ? 700 : 600}
                      fontFamily="IBM Plex Sans, sans-serif"
                      fill="var(--ink-primary)"
                    >
                      {line2.join(' ')}
                    </text>
                  )}
                  <text
                    x={node.x}
                    y={node.y + h / 2 - 6}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="IBM Plex Mono, monospace"
                    fill={palette.stroke}
                  >
                    {isCore ? `★ ${doneCount}/${node.levelIds.length} Levels` : `${doneCount}/${node.levelIds.length}`}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="cmap-legend">
            <span>★ = {cmUi.coreConceptBadge}</span>
            <span>·</span>
            <span>{cmUi.legendHint}</span>
          </div>
        </div>

        {/* Right Inspector Panel */}
        <aside className="cmap-inspector" aria-live="polite">
          <div className="cockpit-meta-row">
            <span className={`evidence-badge evidence-${selectedNode.evidenceLevel}`}>
              {ui.evidence[selectedNode.evidenceLevel].label}
            </span>
            <span className="kbd-chip">
              {selectedNode.importance === 'core'
                ? `★ ${cmUi.coreConceptBadge}`
                : cmUi.supportingConceptBadge}
            </span>
          </div>

          <h2>{selectedLoc.label}</h2>
          <p style={{ margin: '0 0 10px', color: 'var(--ink-primary)', fontSize: 14.5 }}>
            {selectedLoc.shortSummary}
          </p>
          <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: 13.5 }}>
            <strong>{cmUi.whyImportantPrefix}</strong> {selectedLoc.whyItMatters}
          </p>

          <div className="cmap-inspector-section">
            <h3>{cmUi.connectedConcepts}</h3>
            <div className="cmap-rel-list">
              {incomingEdges.map((e, i) => (
                <button
                  key={`in-${i}`}
                  type="button"
                  className="cmap-rel-item"
                  onClick={() => setSelectedId(e.from)}
                >
                  <span>{locale.concepts[e.from]?.label}</span>
                  <span className="cmap-rel-tag">{cmUi.relationLabels[e.relation]} →</span>
                </button>
              ))}
              {outgoingEdges.map((e, i) => (
                <button
                  key={`out-${i}`}
                  type="button"
                  className="cmap-rel-item"
                  onClick={() => setSelectedId(e.to)}
                >
                  <span className="cmap-rel-tag">→ {cmUi.relationLabels[e.relation]}</span>
                  <span>{locale.concepts[e.to]?.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="cmap-inspector-section">
            <h3>{cmUi.relatedLevels}</h3>
            <div className="cmap-level-list">
              {selectedNode.levelIds.map((lid) => {
                const lvl = LEVEL_BY_ID[lid];
                const lLoc = locale.levels[lid];
                const unlocked = isLevelUnlocked(lid, ALL_LEVELS, progress);
                const done = progress.completedLevels[lid]?.completed;
                return (
                  <div key={lid} className="cmap-rel-item">
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>
                        L{lvl.number}: {lLoc.title}
                      </div>
                      {done && (
                        <span style={{ fontSize: 11.5, color: 'var(--accent-sage)' }}>
                          {ui.home.bestScoreLabel}: {progress.completedLevels[lid].bestOriginalScore} PTS
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ padding: '5px 10px', fontSize: 12 }}
                      disabled={!unlocked}
                      onClick={() => onPlayLevel(lid)}
                    >
                      {unlocked ? cmUi.playLevel : ui.home.lockedLabel}
                    </button>
                  </div>
                );
              })}
            </div>
            {!progress.freeExploreMode && (
              <p style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 10 }}>
                {cmUi.lockedHint}
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
