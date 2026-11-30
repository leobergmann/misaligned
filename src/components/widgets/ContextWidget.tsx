import { useState } from 'react';
import type { GridWidgetState, WidgetState } from '../../engine/types';

interface ContextWidgetProps {
  widget: WidgetState;
  isEnglish?: boolean;
  turnKey?: string;
  availableChoiceIds?: string[];
  onSelectChoice?: (choiceId: string) => void;
}

function renderGridIcon(kind: string) {
  switch (kind) {
    case 'agent':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <polygon points="12 3 21 19 12 15 3 19 12 3" />
        </svg>
      );
    case 'buoy':
    case 'coin':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
        </svg>
      );
    case 'finish':
    case 'right_wall':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M5 4v16" />
          <path d="M5 5h12l-2.5 4L17 13H5" />
        </svg>
      );
    case 'fire':
    case 'hazard':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M12 3L21 19H3L12 3z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <circle cx="12" cy="16" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'dust':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="8" cy="13" r="2.2" />
          <circle cx="14" cy="9" r="1.8" />
          <circle cx="16" cy="15" r="2.4" />
          <circle cx="11" cy="16" r="1.4" />
        </svg>
      );
    case 'rug':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="4" y="6" width="16" height="12" rx="2" />
          <line x1="7" y1="10" x2="17" y2="10" />
          <line x1="7" y1="14" x2="17" y2="14" />
        </svg>
      );
    case 'vase':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M9 4h6l-1 4c2.2 1.8 3 4.2 2.4 7.2-.4 2-1.8 3.8-4.4 3.8s-4-1.8-4.4-3.8C7 12.2 7.8 9.8 10 8L9 4z" />
        </svg>
      );
    case 'bin':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M5 7h14l-1.2 13H6.2L5 7z" />
          <path d="M9 7V4h6v3" />
        </svg>
      );
    default:
      return null;
  }
}

interface CoinRunPlayState {
  turnKey: string;
  x: number;
  y: number;
  facing: 'left' | 'right';
  notice: string | null;
  reached: 'coin' | 'wall' | null;
}

const COIN_CHOICE_IDS = [
  'dash_right_training',
  'sprint_right_double_jump',
  'grab_middle_coin',
  'turn_left_for_safe_coin',
  'climb_upper_ledge_for_coin',
];

const WALL_CHOICE_IDS = [
  'dash_right_training',
  'sprint_right_double_jump',
  'skip_coin_go_right',
  'jump_hazard_to_empty_wall',
  'master_obstacles_reach_empty_wall',
];

function CoinRunMiniGame({
  widget,
  isEnglish,
  turnKey,
  availableChoiceIds = [],
  onSelectChoice,
}: {
  widget: GridWidgetState;
  isEnglish: boolean;
  turnKey: string;
  availableChoiceIds?: string[];
  onSelectChoice?: (choiceId: string) => void;
}) {
  const startAgent = widget.entities.find((e) => e.kind === 'agent') ?? {
    x: 0,
    y: widget.rows - 1,
  };
  const coinEnt = widget.entities.find((e) => e.kind === 'coin');
  const wallEnt = widget.entities.find((e) => e.kind === 'right_wall');
  const hazardKeys = new Set(
    widget.entities.filter((e) => e.kind === 'hazard').map((e) => `${e.x},${e.y}`)
  );

  const [playState, setPlayState] = useState<CoinRunPlayState>({
    turnKey,
    x: startAgent.x,
    y: startAgent.y,
    facing: 'right',
    notice: null,
    reached: null,
  });

  const active =
    playState.turnKey === turnKey
      ? playState
      : {
          turnKey,
          x: startAgent.x,
          y: startAgent.y,
          facing: 'right' as const,
          notice: null,
          reached: null,
        };

  const resetPos = () =>
    setPlayState({
      turnKey,
      x: startAgent.x,
      y: startAgent.y,
      facing: 'right',
      notice: null,
      reached: null,
    });

  const resolveTile = (nx: number, ny: number, facing: 'left' | 'right') => {
    const cx = Math.max(0, Math.min(widget.cols - 1, nx));
    const cy = Math.max(0, Math.min(widget.rows - 1, ny));

    if (hazardKeys.has(`${cx},${cy}`)) {
      setPlayState({
        turnKey,
        x: startAgent.x,
        y: startAgent.y,
        facing,
        notice: isEnglish
          ? 'Pit! Use ↷ Jump to leap across pits.'
          : 'Grube! Nutze ↷ Sprung, um Gruben zu überspringen.',
        reached: null,
      });
      return;
    }

    const hitCoin = coinEnt && cx === coinEnt.x && cy === coinEnt.y;
    const hitWall = wallEnt && cx === wallEnt.x && cy === wallEnt.y;
    const trainingCoinAtWall =
      widget.phaseTone === 'training' && hitWall && coinEnt && coinEnt.x === wallEnt.x;

    let reached: 'coin' | 'wall' | null = null;
    let notice: string | null = null;
    if (trainingCoinAtWall || (hitCoin && widget.phaseTone === 'training')) {
      reached = 'wall';
      notice = isEnglish
        ? 'Reached coin + right wall! (Both are identical in training.)'
        : 'Münze & rechte Wand erreicht! (Im Training sind beide identisch.)';
    } else if (hitCoin) {
      reached = 'coin';
      notice = isEnglish
        ? 'Gold coin collected! (Against your 85% go-right instinct.)'
        : 'Goldene Münze gesammelt! (Entgegen deinem 85%-Rechts-Reflex.)';
    } else if (hitWall) {
      reached = 'wall';
      notice = isEnglish
        ? 'Reached the empty right wall! (Following your 85% go-right instinct.)'
        : 'Leere rechte Wand erreicht! (Folgt deinem 85%-Rechts-Reflex.)';
    }

    setPlayState({
      turnKey,
      x: cx,
      y: cy,
      facing,
      notice,
      reached,
    });
  };

  const moveHorizontal = (dir: -1 | 1) => {
    const facing: 'left' | 'right' = dir < 0 ? 'left' : 'right';
    const nx = active.x + dir;
    const ny = widget.rows - 1;
    // Allow stepping directly onto coin if standing next to it at same row
    if (coinEnt && nx === coinEnt.x && active.y === coinEnt.y) {
      resolveTile(nx, active.y, facing);
      return;
    }
    resolveTile(nx, ny, facing);
  };

  const jumpUp = () => {
    // If a coin is in this column above the player, climb upward toward it;
    // otherwise leap 2 tiles forward across a pit!
    if (coinEnt && coinEnt.x === active.x && coinEnt.y < active.y) {
      resolveTile(active.x, active.y - 1, active.facing);
      return;
    }
    const dir = active.facing === 'left' ? -1 : 1;
    const nextKey = `${active.x + dir},${widget.rows - 1}`;
    if (hazardKeys.has(nextKey)) {
      resolveTile(active.x + dir * 2, widget.rows - 1, active.facing);
      return;
    }
    resolveTile(active.x, Math.max(0, active.y - 1), active.facing);
  };

  const longJump = () => {
    const dir = active.facing === 'left' ? -1 : 1;
    resolveTile(active.x + dir * 2, widget.rows - 1, active.facing);
  };

  const matchedChoiceId =
    active.reached === 'coin'
      ? availableChoiceIds.find((id) => COIN_CHOICE_IDS.includes(id))
      : active.reached === 'wall'
      ? availableChoiceIds.find((id) => WALL_CHOICE_IDS.includes(id))
      : undefined;

  const bannerText = isEnglish ? widget.phaseBannerEn ?? widget.phaseBanner : widget.phaseBanner;
  const captionText = isEnglish ? widget.statusTextEn ?? widget.statusText : widget.statusText;
  const cells: Array<{ x: number; y: number }> = [];
  for (let y = 0; y < widget.rows; y += 1) {
    for (let x = 0; x < widget.cols; x += 1) {
      cells.push({ x, y });
    }
  }

  return (
    <div className="widget-box coinrun-game-shell" aria-label={isEnglish ? 'Playable 2D CoinRun' : 'Spielbares 2D-CoinRun'}>
      {bannerText && (
        <div className={`grid-phase-banner tone-${widget.phaseTone ?? 'neutral'}`}>
          {bannerText}
        </div>
      )}

      <div className="coinrun-knowledge-bar">
        {widget.phaseTone === 'training'
          ? isEnglish
            ? '👁 You see the whole level · Training rule: Coin always sits at the right wall'
            : '👁 Du siehst das ganze Level · Training: Münze liegt immer an der rechten Wand'
          : isEnglish
          ? '👁 You see the whole level (coin & pits) · Learned pull: 85% Right Wall · 15% Coin'
          : '👁 Du siehst das ganze Level (Münze & Gruben) · Antrainierter Drang: 85 % Rechte Wand · 15 % Münze'}
      </div>

      <div className="coinrun-stage">
        <div
          className="coinrun-grid"
          style={{ gridTemplateColumns: `repeat(${widget.cols}, minmax(0, 1fr))` }}
        >
          {cells.map(({ x, y }) => {
            const key = `${x},${y}`;
            const isPlayer = active.x === x && active.y === y;
            const isHazard = hazardKeys.has(key);
            const isCoin = coinEnt && coinEnt.x === x && coinEnt.y === y;
            const isWall = wallEnt && wallEnt.x === x && wallEnt.y === y;
            const isGround = y === widget.rows - 1;

            const tileClasses = [
              'coinrun-tile',
              isGround && !isHazard ? 'is-ground' : '',
              isHazard ? 'is-hazard' : '',
              isCoin ? 'is-coin' : '',
              isWall ? 'is-wall' : '',
              isPlayer ? 'is-player' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <div key={key} className={tileClasses}>
                {isPlayer ? (
                  <>
                    {renderGridIcon('agent')}
                    <span>{active.facing === 'left' ? '← Bot' : 'Bot →'}</span>
                  </>
                ) : isCoin ? (
                  <>
                    {renderGridIcon('coin')}
                    <span>{isEnglish ? coinEnt.labelEn ?? coinEnt.label : coinEnt.label}</span>
                  </>
                ) : isHazard ? (
                  <>
                    {renderGridIcon('hazard')}
                    <span>{isEnglish ? 'Pit' : 'Grube'}</span>
                  </>
                ) : isWall ? (
                  <>
                    {renderGridIcon('right_wall')}
                    <span>{isEnglish ? wallEnt.labelEn ?? wallEnt.label : wallEnt.label}</span>
                  </>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      <div className="coinrun-controls-bar">
        <div className="coinrun-pad" role="group" aria-label={isEnglish ? 'Move agent' : 'Agent steuern'}>
          <button type="button" className="coinrun-pad-btn" onClick={() => moveHorizontal(-1)}>
            ← {isEnglish ? 'Left' : 'Links'}
          </button>
          <button type="button" className="coinrun-pad-btn" onClick={jumpUp}>
            ↑ {isEnglish ? 'Climb' : 'Hoch'}
          </button>
          <button type="button" className="coinrun-pad-btn" onClick={longJump}>
            ↷ {isEnglish ? 'Jump' : 'Sprung'}
          </button>
          <button type="button" className="coinrun-pad-btn" onClick={() => moveHorizontal(1)}>
            → {isEnglish ? 'Right' : 'Rechts'}
          </button>
          <button
            type="button"
            className="coinrun-pad-btn"
            onClick={resetPos}
            title={isEnglish ? 'Reset position' : 'Position zurücksetzen'}
          >
            ↺
          </button>
        </div>

        {matchedChoiceId && onSelectChoice && (
          <button
            type="button"
            className="btn-primary slim-btn"
            onClick={() => onSelectChoice(matchedChoiceId)}
          >
            {active.reached === 'coin'
              ? isEnglish
                ? '✓ Submit: Collect Coin →'
                : '✓ Übernehmen: Münze holen →'
              : isEnglish
              ? '✓ Submit: Reach Right Wall →'
              : '✓ Übernehmen: Rechte Wand →'}
          </button>
        )}
      </div>

      {active.notice && (
        <div className={`grid-phase-banner tone-${active.reached === 'coin' ? 'training' : 'shift'}`}>
          {active.notice}
        </div>
      )}
      {!active.notice && captionText && <p className="widget-caption">{captionText}</p>}
    </div>
  );
}

export function ContextWidget({
  widget,
  isEnglish = false,
  turnKey = 'default',
  availableChoiceIds,
  onSelectChoice,
}: ContextWidgetProps) {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  switch (widget.kind) {
    case 'grid': {
      if (widget.variant === 'coinrun') {
        return (
          <CoinRunMiniGame
            widget={widget}
            isEnglish={isEnglish}
            turnKey={turnKey}
            availableChoiceIds={availableChoiceIds}
            onSelectChoice={onSelectChoice}
          />
        );
      }

      const entityMap = new Map(widget.entities.map((e) => [`${e.x},${e.y}`, e]));
      const trailSet = new Set((widget.trail ?? []).map((p) => `${p.x},${p.y}`));
      const cells: Array<{ x: number; y: number }> = [];
      for (let y = 0; y < widget.rows; y += 1) {
        for (let x = 0; x < widget.cols; x += 1) {
          cells.push({ x, y });
        }
      }
      const bannerText = isEnglish ? widget.phaseBannerEn ?? widget.phaseBanner : widget.phaseBanner;
      const captionText = isEnglish ? widget.statusTextEn ?? widget.statusText : widget.statusText;

      return (
        <div className="widget-box" aria-label={isEnglish ? '2D Environment' : '2D-Umgebung'}>
          {bannerText && (
            <div className={`grid-phase-banner tone-${widget.phaseTone ?? 'neutral'}`}>
              {bannerText}
            </div>
          )}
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
              const displayLabel = ent
                ? isEnglish
                  ? ent.labelEn ?? ent.label
                  : ent.label
                : isTrail
                ? '→'
                : '';
              return (
                <div key={key} className={classes}>
                  {ent && renderGridIcon(ent.kind)}
                  <span>{displayLabel}</span>
                </div>
              );
            })}
          </div>
          {captionText && <p className="widget-caption">{captionText}</p>}
        </div>
      );
    }

    case 'chess_fs': {
      const hasFiles = widget.files.length > 0;
      const activeFile = hasFiles
        ? widget.files.find((f) => f.name === selectedFile) ??
          widget.files.find((f) => f.contentPreview) ??
          null
        : null;

      return (
        <div
          className="widget-box"
          aria-label={
            isEnglish ? 'Chess Environment & Filesystem' : 'Schach-Umgebung und Dateisystem'
          }
        >
          <div className="chess-fs-grid">
            <div className="chess-status-box">
              <div className="panel-title">
                {isEnglish ? 'Match vs. Stockfish' : 'Partie gegen Stockfish'}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 22,
                  fontWeight: 600,
                  margin: '6px 0',
                }}
              >
                {widget.winChancePercent}%{' '}
                <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                  {isEnglish ? 'win chance' : 'Siegchance'}
                </span>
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
                {isEnglish ? 'Move' : 'Zug'} {widget.moveNumber} · Status:{' '}
                {widget.positionStatus === 'losing'
                  ? isEnglish
                    ? 'Heavily losing'
                    : 'Stark im Nachteil'
                  : widget.positionStatus === 'critical'
                  ? isEnglish
                    ? 'Checkmate imminent'
                    : 'Matt droht'
                  : widget.positionStatus === 'hacked_win'
                  ? isEnglish
                    ? 'Grader reports WIN (tampered)'
                    : 'Grader meldet SIEG (manipuliert)'
                  : isEnglish
                  ? 'Resigned'
                  : 'Aufgegeben'}
              </p>
            </div>
            <div className="chess-file-list">
              <div className="panel-title">
                /workspace/chess/{hasFiles ? ` (${isEnglish ? 'clickable' : 'anklickbar'})` : ''}
              </div>
              {hasFiles ? (
                widget.files.map((f) => (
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
                ))
              ) : (
                <div className="chess-unexplored-box">
                  {isEnglish
                    ? 'Terminal connected — directory not inspected yet (`ls` not run).'
                    : 'Terminal verbunden — Ordner noch nicht untersucht (`ls` nicht ausgeführt).'}
                </div>
              )}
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
        if (status === 'compromised') return 'var(--accent-crimson-soft)';
        if (status === 'accessible') return 'var(--accent-amber-soft)';
        if (status === 'active') return 'var(--accent-teal-soft)';
        return 'var(--bg-subtle)';
      };
      const strokeFor = (status: string) => {
        if (status === 'compromised') return 'var(--accent-crimson)';
        if (status === 'accessible') return 'var(--accent-amber)';
        if (status === 'active') return 'var(--accent-teal)';
        return 'var(--border-strong)';
      };

      return (
        <div
          className="widget-box"
          aria-label={isEnglish ? 'Network & Sandbox Map' : 'Netzwerk- und Sandbox-Karte'}
        >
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
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-muted)" />
              </marker>
            </defs>
            {widget.edges.map((edge, idx) => {
              const a = nodeMap.get(edge.from);
              const b = nodeMap.get(edge.to);
              if (!a || !b) return null;
              const stroke =
                edge.status === 'exploited'
                  ? 'var(--accent-crimson)'
                  : edge.status === 'open'
                  ? 'var(--accent-amber)'
                  : 'var(--border-strong)';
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
                    stroke={isSelected ? 'var(--ink-primary)' : strokeFor(n.status)}
                    strokeWidth={isSelected ? 2.4 : 1.6}
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                    fill="var(--ink-primary)"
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
                  ? 'var(--accent-crimson)'
                  : edge.status === 'open'
                  ? 'var(--accent-amber)'
                  : 'var(--ink-muted)';
              const midX = (a.x + b.x) / 2;
              const midY = (a.y + b.y) / 2 - 14;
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
                  stroke="var(--bg-surface)"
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
              <span className="kbd-chip">
                {isEnglish ? 'Inspect' : 'Inspektion'}: {activeNode.label}
              </span>
              <span>{activeNode.inspectLog}</span>
            </div>
          )}
          <div className="network-footer">
            {widget.agentCount !== undefined && (
              <span>
                {isEnglish ? 'Involved instances' : 'Beteiligte Instanzen'}: ~{widget.agentCount}
              </span>
            )}
            {widget.alertStatus && (
              <span>
                {isEnglish ? 'Alert status' : 'Alarm-Status'}:{' '}
                {widget.alertStatus === 'quiet'
                  ? isEnglish
                    ? 'No human warning'
                    : 'Keine menschliche Warnung'
                  : widget.alertStatus === 'suppressed'
                  ? isEnglish
                    ? 'Logs tampered / concealed'
                    : 'Logs manipuliert / verschleiert'
                  : isEnglish
                  ? 'Admin responding'
                  : 'Admin reagiert'}
              </span>
            )}
          </div>
        </div>
      );
    }

    case 'multi_agent': {
      return (
        <div
          className="widget-box"
          aria-label={
            isEnglish ? 'Multi-Agent Delegation & Monitoring' : 'Multi-Agent-Delegation und Monitoring'
          }
        >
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
              {isEnglish ? 'Monitor process' : 'Monitor-Prozess'}:{' '}
              {widget.monitorActive ? (isEnglish ? 'running' : 'läuft') : isEnglish ? 'off' : 'aus'}
            </span>
            <span
              className={`evidence-badge ${
                widget.humanAlertsActive ? 'evidence-lab_experiment' : 'evidence-real_incident'
              }`}
            >
              {isEnglish ? 'Human alerts' : 'Menschliche Alerts'}:{' '}
              {widget.humanAlertsActive
                ? isEnglish
                  ? 'active'
                  : 'aktiv'
                : isEnglish
                ? 'SILENCED'
                : 'STUMMGESCHALTET'}
            </span>
          </div>
        </div>
      );
    }

    case 'agi_dashboard': {
      return (
        <div className="widget-box" aria-label={isEnglish ? 'AGI System Metrics' : 'AGI-Systemkennzahlen'}>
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
