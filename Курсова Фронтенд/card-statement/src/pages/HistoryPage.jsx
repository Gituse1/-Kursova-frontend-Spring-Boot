import { useState, useEffect } from 'react'
import { getStatementHistory } from '../api/statements'
import { LoadingOverlay } from '../components/Spinner'
import { fmtDate, fmtDateTime } from '../utils/format'

export default function HistoryPage({ card, onBack, toast }) {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getStatementHistory(card.id)
      .then(d => setHistory(d || []))
      .catch(e => toast(e.message, 'error'))
      .finally(() => setLoading(false))
  }, [card.id])

  const icons = { PDF: '📕', CSV: '📗', EXCEL: '📘' }
  const colors = {
    PDF: { bg: 'rgba(255,79,107,0.12)', color: 'var(--red)' },
    CSV: { bg: 'var(--accent-dim)', color: 'var(--accent)' },
    EXCEL: { bg: 'rgba(79,180,255,0.12)', color: 'var(--blue)' }
  }

  return (
    <>
      <div className="page-header">
        <div>
          <div className="back-btn" onClick={onBack}>← Назад</div>
          <div className="page-title">Історія виписок</div>
          <div className="page-sub">{card.cardType} · {card.currency}</div>
        </div>
      </div>

      <div className="page-body">
        {loading ? <LoadingOverlay /> : history.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📂</div>
            <div>Виписок ще немає</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {history.map(h => (
              <div key={h.id} style={{
                background: 'var(--bg2)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius)', padding: 16,
                display: 'flex', alignItems: 'center', gap: 16,
                transition: 'border-color 0.15s'
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 8,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 16, flexShrink: 0,
                  background: colors[h.format]?.bg,
                  color: colors[h.format]?.color
                }}>
                  {icons[h.format] || '📄'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500 }}>
                    Виписка #{h.id}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>
                    {fmtDate(h.periodStart)} — {fmtDate(h.periodEnd)} · {h.format}
                  </div>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text3)', textAlign: 'right' }}>
                  {fmtDateTime(h.createdAt || h.generatedAt)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}