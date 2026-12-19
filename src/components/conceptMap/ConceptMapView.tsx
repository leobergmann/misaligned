import { useState } from 'react';
import { ALL_LEVELS, CONCEPT_EDGES, CONCEPT_NODES, LEVEL_BY_ID } from '../../content';
import type { LocaleBundle } from '../../content/i18nTypes';
import { isLevelUnlocked } from '../../engine/storage';
import type { ConceptNodeDefinition, EvidenceLevel, PlayerProgress } from '../../engine/types';
import { useIsMobile } from '../../utils/useIsMobile';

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

function nodeDimensions(node: ConceptNodeDefinition): { w: number; h: number } {
  return node.importance === 'core' ? { w: 184, h: 68 } : { w: 164, h: 58 };
}

function buildEdgeGeometry(a: ConceptNodeDefinition, b: ConceptNodeDefinition) {
  const dimA = nodeDimensions(a);
  const dimB = nodeDimensions(b);
  const sameColumn = Math.abs(a.x - b.x) < 20;

  if (sameColumn) {
    const goingDown = b.y > a.y;
    const x1 = a.x;
    const y1 = a.y + (goingDown ? dimA.h / 2 + 2 : -(dimA.h / 2 + 2));
    const x2 = b.x;
    const y2 = b.y + (goingDown ? -(dimB.h / 2 + 6) : dimB.h / 2 + 6);
    const midY = (y1 + y2) / 2;
    return {
      path: `M ${x1} ${y1} L ${x2} ${y2}`,
      labelX: x1 + 42,
      labelY: midY,
    };
  }

  // Left-to-right smooth cubic Bezier curve from right border of A to left border of B
  const x1 = a.x + dimA.w / 2 + 2;
  const y1 = a.y;
  const x2 = b.x - dimB.w / 2 - 6;
  const y2 = b.y;
  const dx = x2 - x1;

  // Special gentle lower arc for long jump orthogonality -> instrumental_convergence
  const isLongJump = dx > 420;
  const c1x = x1 + dx * (isLongJump ? 0.42 : 0.48);
  const c2x = x2 - dx * (isLongJump ? 0.35 : 0.48);
  const c1y = isLongJump && a.id === 'orthogonality' ? y1 + 42 : y1;
  const c2y = isLongJump && a.id === 'orthogonality' ? y2 + 54 : y2;

  // Midpoint on cubic Bezier at t=0.5
  const labelX = 0.125 * x1 + 0.375 * c1x + 0.375 * c2x + 0.125 * x2;
  const labelY = 0.125 * y1 + 0.375 * c1y + 0.375 * c2y + 0.125 * y2 - 8;

  return {
    path: `M ${x1} ${y1} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x2} ${y2}`,
    labelX,
    labelY,
  };
}

export function ConceptMapView({
  locale,
  progress,
  initialFocusId,
  onPlayLevel,
}: ConceptMapViewProps) {
  const ui = locale.ui;
  const cmUi = ui.conceptMap;
  const isEnglish = locale.locale === 'en';
  const isMobile = useIsMobile();
  const [selectedId, setSelectedId] = useState<string>(initialFocusId ?? 'reward_hacking');
  const [filter, setFilter] = useState<EvidenceLevel | 'all'>('all');
  const [focusLinksOnly, setFocusLinksOnly] = useState<boolean>(true);
  const [showMobileDiagram, setShowMobileDiagram] = useState<boolean>(false);

  const nodeMap = new Map(CONCEPT_NODES.map((n) => [n.id, n]));
  const selectedNode = nodeMap.get(selectedId) ?? CONCEPT_NODES[0];
  const selectedLoc = locale.concepts[selectedNode.id];

  const incomingEdges = CONCEPT_EDGES.filter((e) => e.to === selectedNode.id);
  const outgoingEdges = CONCEPT_EDGES.filter((e) => e.from === selectedNode.id);
  const neighborIds = new Set<string>([
    selectedNode.id,
    ...incomingEdges.map((e) => e.from),
    ...outgoingEdges.map((e) => e.to),
  ]);

  const evidenceLevels: Array<EvidenceLevel | 'all'> = [
    'all',
    'foundation',
    'lab_experiment',
    'real_incident',
    'speculative_agi',
  ];

  const stageColumns = isEnglish
    ? [
        { x: 115, title: '1 · FOUNDATIONS' },
        { x: 355, title: '2 · FAILURE MODES' },
        { x: 605, title: '3 · INNER DYNAMICS' },
        { x: 845, title: '4 · CONVERGENCE' },
        { x: 1085, title: '5 · SCALING' },
      ]
    : [
        { x: 115, title: '1 · GRUNDLAGEN' },
        { x: 355, title: '2 · FEHLERMODI' },
        { x: 605, title: '3 · INNERE DYNAMIK' },
        { x: 845, title: '4 · KONVERGENZ' },
        { x: 1085, title: '5 · SKALIERUNG' },
      ];

  return (
    <div>
      <div className="cmap-header">
        <div>
          <h1>{cmUi.title}</h1>
          <p>{cmUi.subtitle}</p>
        </div>
      </div>

      <div className="cmap-toolbar">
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

        {!isMobile ? (
          <button
            id="btn-cmap-focus-toggle"
            type="button"
            className={`filter-btn ${focusLinksOnly ? 'active' : ''}`}
            onClick={() => setFocusLinksOnly((v) => !v)}
          >
            {focusLinksOnly
              ? isEnglish
                ? 'Focus: Selected Links'
                : 'Fokus: Nur gewählte Pfade'
              : isEnglish
              ? 'Showing All Links'
              : 'Alle Pfade sichtbar'}
          </button>
        ) : (
          <button
            id="btn-cmap-mobile-svg-toggle"
            type="button"
            className={`filter-btn ${showMobileDiagram ? 'active' : ''}`}
            onClick={() => setShowMobileDiagram((v) => !v)}
            aria-expanded={showMobileDiagram}
          >
            {showMobileDiagram
              ? isEnglish
                ? '🗺 Hide full diagram'
                : '🗺 Gesamt-Diagramm ausblenden'
              : isEnglish
              ? '🗺 Show full diagram'
              : '🗺 Gesamt-Diagramm anzeigen'}
          </button>
        )}
      </div>

      {isMobile && (
        <div className="cmap-mobile-list" aria-label={cmUi.title}>
          {stageColumns.map((col) => {
            const colNodes = CONCEPT_NODES.filter(
              (n) => Math.abs(n.x - col.x) < 20 && (filter === 'all' || n.evidenceLevel === filter)
            );
            if (colNodes.length === 0) return null;
            return (
              <div key={col.title} className="cmap-mobile-stage">
                <div className="cmap-mobile-stage-title">{col.title}</div>
                <div className="cmap-mobile-chips">
                  {colNodes.map((node) => {
                    const nLoc = locale.concepts[node.id];
                    const palette = EVIDENCE_COLORS[node.evidenceLevel];
                    const doneCount = node.levelIds.filter(
                      (lid) => progress.completedLevels[lid]?.completed
                    ).length;
                    const isSelected = node.id === selectedNode.id;
                    return (
                      <button
                        key={node.id}
                        id={`cmap-mobile-node-${node.id}`}
                        type="button"
                        className={`cmap-mobile-chip ${isSelected ? 'active' : ''}`}
                        style={{ '--chip-accent': palette.stroke } as React.CSSProperties}
                        onClick={() => setSelectedId(node.id)}
                        aria-pressed={isSelected}
                      >
                        <span className="cmap-mobile-dot" style={{ background: palette.stroke }} />
                        <span className="cmap-mobile-label">
                          {node.importance === 'core' ? '★ ' : ''}
                          {nLoc.label}
                        </span>
                        <span className="cmap-mobile-count">
                          {doneCount}/{node.levelIds.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="cmap-layout">
        <div
          className="cmap-canvas-card"
          style={isMobile && !showMobileDiagram ? { display: 'none' } : undefined}
        >
          <svg viewBox="0 0 1200 590" className="cmap-svg" role="img" aria-label={cmUi.title}>
            <defs>
              <marker
                id="cm-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-muted)" />
              </marker>
              <marker
                id="cm-arrow-active"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-teal)" />
              </marker>
            </defs>

            {/* 5 Structured Stage Lanes */}
            {stageColumns.map((col, idx) => (
              <g key={col.title}>
                <rect
                  x={col.x - 104}
                  y={16}
                  width={208}
                  height={558}
                  rx={10}
                  fill={idx % 2 === 0 ? 'var(--bg-subtle)' : 'transparent'}
                  stroke="var(--border-subtle)"
                  strokeWidth={1}
                  opacity={0.7}
                />
                <text
                  x={col.x}
                  y={42}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="0.06em"
                  fill="var(--ink-muted)"
                >
                  {col.title}
                </text>
              </g>
            ))}

            {/* Background (non-active) Causal Edges first */}
            {CONCEPT_EDGES.map((edge, idx) => {
              const a = nodeMap.get(edge.from);
              const b = nodeMap.get(edge.to);
              if (!a || !b) return null;
              const touchesSelected = edge.from === selectedNode.id || edge.to === selectedNode.id;
              if (touchesSelected) return null;

              const filterDimmed =
                filter !== 'all' && a.evidenceLevel !== filter && b.evidenceLevel !== filter;
              const geom = buildEdgeGeometry(a, b);

              return (
                <path
                  key={`bg-${edge.from}-${edge.to}-${idx}`}
                  d={geom.path}
                  fill="none"
                  stroke="var(--border-strong)"
                  strokeWidth={1.35}
                  opacity={filterDimmed ? 0.08 : focusLinksOnly ? 0.16 : 0.55}
                  markerEnd="url(#cm-arrow)"
                />
              );
            })}

            {/* Highlighted Active Edges on top (with clean relation tags!) */}
            {CONCEPT_EDGES.map((edge, idx) => {
              const a = nodeMap.get(edge.from);
              const b = nodeMap.get(edge.to);
              if (!a || !b) return null;
              const touchesSelected = edge.from === selectedNode.id || edge.to === selectedNode.id;
              if (!touchesSelected) return null;

              const geom = buildEdgeGeometry(a, b);
              const relText = cmUi.relationLabels[edge.relation];

              return (
                <g key={`fg-${edge.from}-${edge.to}-${idx}`}>
                  <path
                    d={geom.path}
                    fill="none"
                    stroke="var(--accent-teal)"
                    strokeWidth={2.5}
                    markerEnd="url(#cm-arrow-active)"
                  />
                  <text
                    x={geom.labelX}
                    y={geom.labelY}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                    fill="var(--accent-teal)"
                    stroke="var(--bg-surface)"
                    strokeWidth={4}
                    paintOrder="stroke"
                  >
                    {relText}
                  </text>
                </g>
              );
            })}

            {/* Concept Nodes */}
            {CONCEPT_NODES.map((node) => {
              const loc = locale.concepts[node.id];
              const isCore = node.importance === 'core';
              const isSelected = node.id === selectedNode.id;
              const isNeighbor = neighborIds.has(node.id);
              const filterDimmed = filter !== 'all' && node.evidenceLevel !== filter;
              const focusDimmed = focusLinksOnly && !isNeighbor;
              const palette = EVIDENCE_COLORS[node.evidenceLevel];
              const { w, h } = nodeDimensions(node);
              const doneCount = node.levelIds.filter(
                (lid) => progress.completedLevels[lid]?.completed
              ).length;

              // Split long labels cleanly into max 2 balanced lines
              const words = loc.label.split(' ');
              const line1: string[] = [];
              const line2: string[] = [];
              for (const word of words) {
                if (
                  line1.join(' ').length + word.length < (isCore ? 18 : 16) &&
                  line2.length === 0
                ) {
                  line1.push(word);
                } else {
                  line2.push(word);
                }
              }

              return (
                <g
                  key={node.id}
                  className="cmap-node-group"
                  opacity={filterDimmed ? 0.22 : focusDimmed ? 0.52 : 1}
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
                    strokeWidth={isSelected ? 2.8 : isCore ? 1.8 : 1.2}
                  />
                  <text
                    x={node.x}
                    y={node.y - (line2.length > 0 ? 8 : 0)}
                    textAnchor="middle"
                    fontSize={isCore ? 12 : 11}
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
                      fontSize={isCore ? 12 : 11}
                      fontWeight={isCore ? 700 : 600}
                      fontFamily="IBM Plex Sans, sans-serif"
                      fill="var(--ink-primary)"
                    >
                      {line2.join(' ')}
                    </text>
                  )}
                  <text
                    x={node.x}
                    y={node.y + h / 2 - 7}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fill={palette.stroke}
                  >
                    {isCore
                      ? `★ ${doneCount}/${node.levelIds.length} Levels`
                      : `${doneCount}/${node.levelIds.length} Levels`}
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
