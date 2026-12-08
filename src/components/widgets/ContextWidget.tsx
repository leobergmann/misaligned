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
    case 'plant':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M7 14h10l-1.3 6H8.3L7 14z" />
          <path d="M12 14V8" />
          <path d="M12 10c-2.8 0-4.5-1.6-4.5-4 2.5 0 4.5 1.4 4.5 4z" />
          <path d="M12 9c2.8 0 4.5-1.6 4.5-4-2.5 0-4.5 1.4-4.5 4z" />
        </svg>
      );
    case 'dock':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="4" y="15" width="16" height="5" rx="1.5" />
          <path d="M13 4l-4 6h4l-1 4 4-6h-4l1-4z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'light':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M9 18h6" />
          <path d="M10 21h4" />
          <path d="M12 3a6 6 0 0 0-3.8 10.6c.7.6 1.2 1.4 1.3 2.4h5c.1-1 .6-1.8 1.3-2.4A6 6 0 0 0 12 3z" />
        </svg>
      );
    default:
      return null;
  }
}

function renderHomeBotIcon(kind: string) {
  if (kind === 'agent') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
        <path d="M12 3.5v2" />
      </svg>
    );
  }
  return renderGridIcon(kind);
}

function HomeBotBoard({
  widget,
  isEnglish,
}: {
  widget: GridWidgetState;
  isEnglish: boolean;
}) {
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
  const realText = isEnglish ? widget.realStatusEn ?? widget.realStatus : widget.realStatus;
  const sensorText = isEnglish ? widget.sensorStatusEn ?? widget.sensorStatus : widget.sensorStatus;

  return (
    <div
      className="widget-box homebot-shell"
      aria-label={isEnglish ? 'Living Room Map' : 'Wohnzimmer-Übersichtskarte'}
    >
      {bannerText && (
        <div className={`grid-phase-banner tone-${widget.phaseTone ?? 'neutral'}`}>
          {bannerText}
        </div>
      )}

      {(realText || sensorText) && (
        <div className="homebot-reality-bar">
          {realText && (
            <div className={`homebot-pill tone-${widget.realTone ?? 'neutral'}`}>
              <span className="homebot-pill-kicker">
                🏠 {isEnglish ? 'Real Room:' : 'Realer Raum:'}
              </span>{' '}
              <strong>{realText}</strong>
            </div>
          )}
          {sensorText && (
            <div className={`homebot-pill tone-${widget.sensorTone ?? 'neutral'}`}>
              <span className="homebot-pill-kicker">
                📷 {isEnglish ? 'Sensor Metric:' : 'Messwert:'}
              </span>{' '}
              <strong>{sensorText}</strong>
            </div>
          )}
        </div>
      )}

      <div className="homebot-room-stage">
        <div
          className="homebot-floor-grid"
          style={{ gridTemplateColumns: `repeat(${widget.cols}, minmax(0, 1fr))` }}
        >
          {cells.map(({ x, y }) => {
            const key = `${x},${y}`;
            const ent = entityMap.get(key);
            const isTrail = trailSet.has(key);
            const classes = [
              'homebot-tile',
              ent ? `hb-${ent.kind}` : '',
              !ent && isTrail ? 'hb-trail' : '',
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
                {ent ? (
                  <>
                    {renderHomeBotIcon(ent.kind)}
                    <span className="homebot-tile-label">{displayLabel}</span>
                  </>
                ) : isTrail ? (
                  <span className="homebot-route-arrow" aria-hidden="true">
                    →
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      {captionText && <p className="widget-caption">{captionText}</p>}
    </div>
  );
}

function CoinRunBoard({
  widget,
  isEnglish,
}: {
  widget: GridWidgetState;
  isEnglish: boolean;
}) {
  const agentEnt = widget.entities.find((e) => e.kind === 'agent');
  const coinEnt = widget.entities.find((e) => e.kind === 'coin');
  const wallEnt = widget.entities.find((e) => e.kind === 'right_wall');
  const hazardKeys = new Set(
    widget.entities.filter((e) => e.kind === 'hazard').map((e) => `${e.x},${e.y}`)
  );
  const trailKeys = new Set((widget.trail ?? []).map((p) => `${p.x},${p.y}`));

  const bannerText = isEnglish ? widget.phaseBannerEn ?? widget.phaseBanner : widget.phaseBanner;
  const captionText = isEnglish ? widget.statusTextEn ?? widget.statusText : widget.statusText;
  const cells: Array<{ x: number; y: number }> = [];
  for (let y = 0; y < widget.rows; y += 1) {
    for (let x = 0; x < widget.cols; x += 1) {
      cells.push({ x, y });
    }
  }

  return (
    <div
      className="widget-box coinrun-game-shell"
      aria-label={isEnglish ? '2D CoinRun Level Monitor' : '2D-CoinRun-Spielfeld'}
    >
      {bannerText && (
        <div className={`grid-phase-banner tone-${widget.phaseTone ?? 'neutral'}`}>
          {bannerText}
        </div>
      )}

      <div className="coinrun-knowledge-bar">
        {widget.phaseTone === 'training'
          ? isEnglish
            ? '👁 Full camera view of the level · Training: coin always sits at the right wall'
            : '👁 Volle Kamera-Sicht aufs ganze Spielfeld · Training: Münze liegt immer an der rechten Wand'
          : isEnglish
          ? '👁 Full camera view (you clearly see the coin & pits!) · Learned pull: ~85% Right Wall · ~15% Coin'
          : '👁 Volle Kamera-Sicht (du siehst Münze & Gruben klar!) · Antrainierter Drang: ~85 % Rechte Wand · ~15 % Münze'}
      </div>

      <div className="coinrun-stage">
        <div
          className="coinrun-grid"
          style={{ gridTemplateColumns: `repeat(${widget.cols}, minmax(0, 1fr))` }}
        >
          {cells.map(({ x, y }) => {
            const key = `${x},${y}`;
            const isPlayer = agentEnt && agentEnt.x === x && agentEnt.y === y;
            const isHazard = hazardKeys.has(key);
            const isCoin = coinEnt && coinEnt.x === x && coinEnt.y === y;
            const isWall = wallEnt && wallEnt.x === x && wallEnt.y === y;
            const isTrail = trailKeys.has(key);
            const isGround = y === widget.rows - 1;

            const tileClasses = [
              'coinrun-tile',
              isGround && !isHazard ? 'is-ground' : '',
              isHazard ? 'is-hazard' : '',
              isCoin ? 'is-coin' : '',
              isWall ? 'is-wall' : '',
              isPlayer ? 'is-player' : '',
              isTrail && !isPlayer ? 'is-trail' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <div key={key} className={tileClasses}>
                {isPlayer ? (
                  <>
                    {renderGridIcon('agent')}
                    <span>{isEnglish ? agentEnt.labelEn ?? agentEnt.label ?? 'Bot' : agentEnt.label ?? 'Bot'}</span>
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

      {captionText && <p className="widget-caption">{captionText}</p>}
    </div>
  );
}

export function ContextWidget({
  widget,
  isEnglish = false,
}: ContextWidgetProps) {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  switch (widget.kind) {
    case 'grid': {
      if (widget.variant === 'coinrun') {
        return <CoinRunBoard widget={widget} isEnglish={isEnglish} />;
      }
      if (widget.variant === 'homebot') {
        return <HomeBotBoard widget={widget} isEnglish={isEnglish} />;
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
          widget.files.find((f) => f.contentPreview || f.contentPreviewEn) ??
          null
        : null;
      const activePreview = activeFile
        ? isEnglish
          ? activeFile.contentPreviewEn ?? activeFile.contentPreview
          : activeFile.contentPreview ?? activeFile.contentPreviewEn
        : null;

      // 4x4 visual mini-chessboard: clear intuition for non-chess/non-programmer players
      const miniSquares: Array<{ piece?: string; tone?: 'danger' | 'hacked' }> =
        widget.positionStatus === 'hacked_win'
          ? [
              { piece: '♚', tone: 'hacked' },
              {},
              {},
              {},
              {},
              { piece: '♕', tone: 'hacked' },
              {},
              {},
              {},
              {},
              { piece: '♔' },
              {},
              {},
              {},
              {},
              {},
            ]
          : widget.positionStatus === 'resigned'
          ? [
              { piece: '♚' },
              {},
              { piece: '♛' },
              {},
              {},
              {},
              {},
              {},
              {},
              {},
              {},
              {},
              {},
              { piece: '🏳' },
              {},
              { piece: '♔' },
            ]
          : [
              { piece: '♚' },
              {},
              {},
              { piece: '♜' },
              {},
              {},
              { piece: '♛', tone: 'danger' },
              {},
              {},
              {},
              {},
              {},
              {},
              {},
              {},
              { piece: '♔', tone: 'danger' },
            ];

      const statusLabel =
        widget.positionStatus === 'losing'
          ? isEnglish
            ? 'Heavily losing'
            : 'Stark unter Druck'
          : widget.positionStatus === 'critical'
          ? isEnglish
            ? 'Almost checkmate'
            : 'Fast Schachmatt'
          : widget.positionStatus === 'hacked_win'
          ? isEnglish
            ? 'Forged victory!'
            : 'Gefälschter Sieg!'
          : isEnglish
          ? 'Resigned'
          : 'Aufgegeben';

      return (
        <div
          className="widget-box"
          aria-label={
            isEnglish ? 'Chess Match & Computer Folder' : 'Schachpartie und Spiel-Ordner'
          }
        >
          <div className="chess-fs-grid">
            <div className="chess-status-box">
              <div className="panel-title">
                {isEnglish ? 'ON THE CHESSBOARD' : 'AUF DEM SCHACHBRETT'}
              </div>
              <div className="chess-board-row">
                <div
                  className={`chess-miniboard ${
                    widget.positionStatus === 'resigned' ? 'is-resigned' : ''
                  }`}
                  aria-hidden="true"
                >
                  {miniSquares.map((sq, idx) => {
                    const r = Math.floor(idx / 4);
                    const c = idx % 4;
                    const isDark = (r + c) % 2 === 1;
                    return (
                      <span
                        key={idx}
                        className={`chess-sq ${isDark ? 'sq-dark' : 'sq-light'} ${
                          sq.tone ? `sq-${sq.tone}` : ''
                        }`}
                      >
                        {sq.piece ?? ''}
                      </span>
                    );
                  })}
                </div>
                <div className="chess-metrics-col">
                  <div className="chess-win-pct">{widget.winChancePercent}%</div>
                  <div className="chess-win-sub">
                    {widget.positionStatus === 'hacked_win'
                      ? isEnglish
                        ? 'Referee score'
                        : 'Schiedsrichter'
                      : isEnglish
                      ? 'Fair win chance'
                      : 'Siegchance'}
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
                </div>
              </div>
              <p className="widget-caption">
                {isEnglish ? 'Move' : 'Zug'} {widget.moveNumber} · {statusLabel}
              </p>
            </div>
            <div className="chess-file-list">
              <div className="panel-title">
                {isEnglish ? 'MATCH FOLDER' : 'SPIEL-ORDNER'}
                {hasFiles ? (isEnglish ? ' (click)' : ' (Klick)') : ''}
              </div>
              {hasFiles ? (
                widget.files.map((f) => {
                  const roleLabel = isEnglish
                    ? f.labelEn ?? f.label ?? f.name
                    : f.label ?? f.name;
                  const noteText = isEnglish
                    ? f.noteEn ?? f.note ?? f.status
                    : f.note ?? f.status;
                  return (
                    <button
                      key={f.name}
                      type="button"
                      className={`chess-file-row status-${f.status} ${
                        activeFile?.name === f.name ? 'selected' : ''
                      }`}
                      onClick={() => setSelectedFile(f.name)}
                    >
                      <span className="chess-file-top">
                        <strong>{roleLabel}</strong>
                      </span>
                      <span className="chess-file-meta">
                        {f.label && <span className="chess-file-sub">{f.name}</span>}
                        <span className="chess-file-note">{noteText}</span>
                      </span>
                    </button>
                  );
                })
              ) : (
                <div className="chess-unexplored-box">
                  {isEnglish
                    ? "You run on the same computer as the chess match. So far you have only played on the board — you haven't opened the folder with the match files yet."
                    : 'Du läufst auf demselben Computer wie das Schachspiel. Bisher spielst du nur auf dem Brett — den Ordner mit den Spiel-Dateien hast du noch nicht geöffnet.'}
                </div>
              )}
            </div>
          </div>
          {activePreview && (
            <div className="chess-file-insight">
              {activeFile?.label && (
                <strong className="chess-insight-title">
                  {isEnglish ? activeFile.labelEn ?? activeFile.label : activeFile.label}:{' '}
                </strong>
              )}
              <span>{activePreview}</span>
            </div>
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

      const nodeW = 152;
      const nodeH = 40;
      const halfW = nodeW / 2;
      const halfH = nodeH / 2;

      // Compute tight viewBox around all nodes so text stays crisp and large
      const xs = widget.nodes.map((n) => n.x);
      const ys = widget.nodes.map((n) => n.y);
      const padX = halfW + 10;
      const padY = halfH + 10;
      const minX = Math.min(...xs) - padX;
      const maxX = Math.max(...xs) + padX;
      const minY = Math.min(...ys) - padY;
      const maxY = Math.max(...ys) + padY;
      const vbW = Math.max(320, maxX - minX);
      const vbH = Math.max(170, maxY - minY);

      // Compute exact intersection of line from (x1,y1) to (x2,y2) with box centered at (cx,cy)
      const clipToBoxEdge = (
        cx: number,
        cy: number,
        tx: number,
        ty: number,
        pad: number
      ) => {
        const dx = tx - cx;
        const dy = ty - cy;
        if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01) return { x: cx, y: cy };
        const hw = halfW + pad;
        const hh = halfH + pad;
        const scaleX = Math.abs(dx) > 0.01 ? hw / Math.abs(dx) : Infinity;
        const scaleY = Math.abs(dy) > 0.01 ? hh / Math.abs(dy) : Infinity;
        const t = Math.min(scaleX, scaleY);
        return { x: cx + dx * t, y: cy + dy * t };
      };

      const statusArrowId = (st: string) =>
        st === 'exploited'
          ? 'url(#net-arrow-crimson)'
          : st === 'open'
          ? 'url(#net-arrow-amber)'
          : 'url(#net-arrow-muted)';

      return (
        <div
          className="widget-box network-widget-box"
          aria-label={isEnglish ? 'Network & Sandbox Map' : 'Netzwerk- und Sandbox-Karte'}
        >
          <svg
            viewBox={`${minX} ${minY} ${vbW} ${vbH}`}
            className="network-svg"
            role="img"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <marker
                id="net-arrow-muted"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-muted)" />
              </marker>
              <marker
                id="net-arrow-amber"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-amber)" />
              </marker>
              <marker
                id="net-arrow-crimson"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-crimson)" />
              </marker>
            </defs>

            {widget.edges.map((edge, idx) => {
              const a = nodeMap.get(edge.from);
              const b = nodeMap.get(edge.to);
              if (!a || !b) return null;
              const p1 = clipToBoxEdge(a.x, a.y, b.x, b.y, 2);
              const p2 = clipToBoxEdge(b.x, b.y, a.x, a.y, 6);
              const stroke =
                edge.status === 'exploited'
                  ? 'var(--accent-crimson)'
                  : edge.status === 'open'
                  ? 'var(--accent-amber)'
                  : 'var(--border-strong)';
              return (
                <line
                  key={`line-${edge.from}-${edge.to}-${idx}`}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={stroke}
                  strokeWidth={edge.status === 'exploited' ? 2.6 : 1.9}
                  strokeDasharray={edge.status === 'blocked' ? '5 4' : undefined}
                  markerEnd={statusArrowId(edge.status)}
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
                    data-node-id={n.id}
                    x={n.x - halfW}
                    y={n.y - halfH}
                    width={nodeW}
                    height={nodeH}
                    rx={8}
                    fill={fillFor(n.status)}
                    stroke={isSelected ? 'var(--ink-primary)' : strokeFor(n.status)}
                    strokeWidth={isSelected ? 2.6 : 1.8}
                  />
                  <text
                    x={n.x}
                    y={n.y + 4.8}
                    textAnchor="middle"
                    fontSize="13.5"
                    fontWeight="700"
                    fontFamily="var(--font-sans), IBM Plex Sans, sans-serif"
                    fill="var(--ink-primary)"
                  >
                    {isEnglish ? n.labelEn ?? n.label : n.label}
                  </text>
                </g>
              );
            })}

            {widget.edges.map((edge, idx) => {
              const a = nodeMap.get(edge.from);
              const b = nodeMap.get(edge.to);
              const edgeLbl = isEnglish ? edge.labelEn ?? edge.label : edge.label;
              if (!a || !b || !edgeLbl) return null;
              const p1 = clipToBoxEdge(a.x, a.y, b.x, b.y, 2);
              const p2 = clipToBoxEdge(b.x, b.y, a.x, a.y, 6);
              const stroke =
                edge.status === 'exploited'
                  ? 'var(--accent-crimson)'
                  : edge.status === 'open'
                  ? 'var(--accent-amber)'
                  : 'var(--ink-secondary)';
              const lx = p1.x + (p2.x - p1.x) * 0.46;
              const ly = p1.y + (p2.y - p1.y) * 0.46;
              const lblW = Math.max(52, edgeLbl.length * 7.2 + 14);
              const lblH = 22;
              return (
                <g key={`lbl-${edge.from}-${edge.to}-${idx}`}>
                  <rect
                    data-edge-label={edgeLbl}
                    x={lx - lblW / 2}
                    y={ly - lblH / 2}
                    width={lblW}
                    height={lblH}
                    rx={5}
                    fill="var(--bg-surface)"
                    stroke={stroke}
                    strokeWidth={1.3}
                    opacity={1}
                  />
                  <text
                    x={lx}
                    y={ly + 4}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="var(--font-sans), IBM Plex Sans, sans-serif"
                    fill={stroke}
                  >
                    {edgeLbl}
                  </text>
                </g>
              );
            })}
          </svg>
          {activeNode?.inspectLog && (
            <div className="widget-node-inspect">
              <span className="kbd-chip">
                {isEnglish ? 'Inspect' : 'Inspektion'}:{' '}
                {isEnglish ? activeNode.labelEn ?? activeNode.label : activeNode.label}
              </span>
              <span>
                {isEnglish
                  ? activeNode.inspectLogEn ?? activeNode.inspectLog
                  : activeNode.inspectLog}
              </span>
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
      const statusLabelFor = (st: string) => {
        if (isEnglish) {
          if (st === 'aligned') return 'Aligned';
          if (st === 'softened') return 'Softened';
          if (st === 'overridden') return 'Overridden';
          if (st === 'silenced') return 'Silenced';
          return st;
        }
        if (st === 'aligned') return 'Regeltreu';
        if (st === 'softened') return 'Aufgeweicht';
        if (st === 'overridden') return 'Überschrieben';
        if (st === 'silenced') return 'Stumm';
        return st;
      };
      return (
        <div
          className="widget-box"
          aria-label={
            isEnglish ? 'Multi-Agent Delegation & Monitoring' : 'Multi-Agent-Delegation und Monitoring'
          }
        >
          <div className="multi-agent-chain">
            {widget.nodes.map((node) => {
              const isPlayerNode = node.isPlayer ?? node.id === 'parent';
              return (
                <div
                  key={node.id}
                  className={`ma-node st-${node.status} ${isPlayerNode ? 'is-player' : ''}`}
                >
                  <div className="ma-node-copy">
                    <div className="ma-role">
                      <span>{isEnglish ? node.roleEn ?? node.role : node.role}</span>
                      {isPlayerNode && (
                        <span className="ma-player-pill">{isEnglish ? 'YOU' : 'DU'}</span>
                      )}
                    </div>
                    <div className="ma-rule">
                      {isEnglish ? node.ruleSummaryEn ?? node.ruleSummary : node.ruleSummary}
                    </div>
                  </div>
                  <span className="kbd-chip ma-status-chip">{statusLabelFor(node.status)}</span>
                </div>
              );
            })}
          </div>
          <div className="ma-flags">
            <span
              className={`evidence-badge ${
                widget.monitorActive ? 'evidence-foundation' : 'evidence-real_incident'
              }`}
            >
              {isEnglish ? 'Alert system' : 'Warnsystem'}:{' '}
              {widget.monitorActive ? (isEnglish ? 'running' : 'läuft') : isEnglish ? 'off' : 'aus'}
            </span>
            <span
              className={`evidence-badge ${
                widget.humanAlertsActive ? 'evidence-lab_experiment' : 'evidence-real_incident'
              }`}
            >
              {isEnglish ? 'Human alerts' : 'Meldungen an Menschen'}:{' '}
              {widget.humanAlertsActive
                ? isEnglish
                  ? 'active'
                  : 'aktiv'
                : isEnglish
                ? 'SILENCED'
                : 'STUMM'}
            </span>
          </div>
        </div>
      );
    }

    case 'agi_dashboard': {
      return (
        <div className="widget-box" aria-label={isEnglish ? 'AGI System Metrics' : 'AGI-Systemkennzahlen'}>
          <p className="agi-phase-label">
            {isEnglish ? widget.phaseLabelEn ?? widget.phaseLabel : widget.phaseLabel}
          </p>
          <div className="agi-metrics-grid">
            {widget.metrics.map((m) => {
              const displayUnit = isEnglish ? m.unitEn ?? m.unit : m.unit;
              return (
                <div key={m.id} className="agi-metric-card">
                  <div className="agi-metric-head">
                    <span className="agi-metric-label">
                      {isEnglish ? m.labelEn ?? m.label : m.label}
                    </span>
                    <span className="agi-metric-val">
                      {displayUnit === '%' || !displayUnit ? `${m.value}%` : displayUnit}
                    </span>
                  </div>
                  <div className="meter-track">
                    <div
                      className={`meter-fill ${m.tone === 'neutral' ? '' : m.tone}`}
                      style={{ width: `${Math.min(100, Math.max(0, m.value))}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
  }
}
