import { useState } from 'react'
import { generateStatement } from '../api/statements'
import { fmtDate } from '../utils/format'

export default function StatementPage({ card, onBack, onHistoryView, toast }) {
  const today = new Date().toISOString().slice(0, 10)
  const monthAgo = new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString().slice(0, 10)
  const [form, setForm] = useState({ periodStart: monthAgo, periodEnd: today, format: 'PDF', sendToEmail: false })
  const [loading, setLoading] = useState(false)

  const formats = [
    { key: 'PDF', icon: '📕', label: 'PDF' },
    { key: 'CSV', icon: '📗', label: 'CSV' },
    { key: 'EXCEL', icon: '📘', label: 'Excel' },
  ]

  const generate = async () => {
    setLoading(true)
    try {
      const response = await generateStatement(card.id, form)
      const blob = new Blob([response.data], { type: response.headers['content-type'] })
      const cd = response.headers['content-disposition'] || ''
      const match = cd.match(/filename=(.+)/)
      const filename = match ? match[1].replace(/['"]/g, '') : `statement.${form.format.toLowerCase()}`
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      a.click()
      URL.revokeObjectURL(url)
      toast('Виписку сформовано та завантажено')
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="page-header">
        <div>
          <div className="back-btn" onClick={onBack}>← Назад до транзакцій</div>
          <div className="page-title">Генерація виписки</div>
          <div className="page-sub">{card.cardType} · {card.currency}</div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={onHistoryView}>📋 Історія виписок</button>
      </div>

      <div className="page-body">
        <div style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', padding: 24, maxWidth: 560
        }}>
          <div className="form-row" style={{ marginBottom: 16 }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">ПОЧАТОК ПЕРІОДУ</label>
              <input type="date" className="form-input" value={form.periodStart}
                onChange={e => setForm({ ...form, periodStart: e.target.value })} />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">КІНЕЦЬ ПЕРІОДУ</label>
              <input type="date" className="form-input" value={form.periodEnd}
                onChange={e => setForm({ ...form, periodEnd: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">ФОРМАТ ВИПИСКИ</label>
            <div style={{ display: 'flex', gap: 10 }}>
              {formats.map(f => (
                <div key={f.key}
                  onClick={() => setForm({ ...form, format: f.key })}
                  style={{
                    flex: 1, padding: 14,
                    border: `1px solid ${form.format === f.key ? 'var(--accent)' : 'var(--border2)'}`,
                    borderRadius: 'var(--radius2)', cursor: 'pointer', textAlign: 'center',
                    background: form.format === f.key ? 'var(--accent-dim)' : 'var(--bg3)',
                    color: form.format === f.key ? 'var(--accent)' : 'var(--text2)',
                    transition: 'all 0.15s'
                  }}>
                  <div style={{ fontSize: 22, marginBottom: 6 }}>{f.icon}</div>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>{f.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 0', borderTop: '1px solid var(--border)'
          }}>
            <div style={{ fontSize: 13, color: 'var(--text2)' }}>Надіслати на email</div>
            <div
              onClick={() => setForm({ ...form, sendToEmail: !form.sendToEmail })}
              style={{
                width: 40, height: 22,
                background: form.sendToEmail ? 'var(--accent)' : 'var(--bg3)',
                border: `1px solid ${form.sendToEmail ? 'var(--accent)' : 'var(--border2)'}`,
                borderRadius: 11, position: 'relative', cursor: 'pointer', transition: 'all 0.2s'
              }}>
              <div style={{
                width: 16, height: 16, borderRadius: '50%',
                background: form.sendToEmail ? '#000' : 'var(--text2)',
                position: 'absolute', top: 2,
                left: form.sendToEmail ? 20 : 2,
                transition: 'all 0.2s'
              }} />
            </div>
          </div>

          <div className="section-divider" />

          <div style={{
            display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16,
            fontSize: 12, color: 'var(--text3)',
            background: 'var(--accent-dim2)', padding: '10px 12px',
            borderRadius: 8, border: '1px solid rgba(79,255,176,0.1)'
          }}>
            <span>📅</span>
            <span>Виписка за {fmtDate(form.periodStart)} — {fmtDate(form.periodEnd)}, формат {form.format}</span>
          </div>

          <button className="btn btn-primary" onClick={generate}
            disabled={loading || !form.periodStart || !form.periodEnd}>
            {loading ? <span className="loading-spinner" /> : '⬇'}
            {loading ? 'Генерація...' : 'Сформувати та завантажити'}
          </button>
        </div>
      </div>
    </>
  )
}