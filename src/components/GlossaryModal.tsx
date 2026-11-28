import { useEffect, useState } from 'react';
import type { LocaleBundle } from '../content/i18nTypes';

interface GlossaryModalProps {
  locale: LocaleBundle;
  onClose: () => void;
}

export function GlossaryModal({ locale, onClose }: GlossaryModalProps) {
  const [query, setQuery] = useState('');
  const gUi = locale.ui.glossary;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const normalized = query.trim().toLowerCase();
  const filtered = locale.glossary.filter(
    (item) =>
      !normalized ||
      item.term.toLowerCase().includes(normalized) ||
      item.definition.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized)
  );

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={gUi.title}
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>{gUi.title}</h2>
            <p>{gUi.subtitle}</p>
          </div>
          <button
            id="btn-close-glossary"
            type="button"
            className="btn-secondary"
            style={{ padding: '6px 12px', fontSize: 13 }}
            onClick={onClose}
          >
            {gUi.closeButton}
          </button>
        </div>

        <input
          id="glossary-search"
          type="search"
          className="glossary-search-input"
          placeholder={gUi.searchPlaceholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />

        <div className="glossary-list">
          {filtered.length === 0 && <p className="glossary-empty">{gUi.emptyState}</p>}
          {filtered.map((item) => (
            <article key={item.id} className="glossary-item">
              <div className="glossary-item-head">
                <strong>{item.term}</strong>
                <span className="kbd-chip">{item.category}</span>
              </div>
              <p className="glossary-def">{item.definition}</p>
              {item.example && <p className="glossary-ex">{item.example}</p>}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
