import { useState, useEffect } from 'react'
import { getMonthlyStats } from '../api/stats'
import { LoadingOverlay } from '../components/Spinner'
import { fmtAmount } from '../utils/format'

export default function StatsPage({ card, onBack, toast }) {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  const now = new Date()
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1)

  const [dateFrom, setDateFrom] = useState(firstDay.toISOString().slice(0, 10))
  const [dateTo, setDateTo] = useState(now.toISOString().slice(0, 10))

  const loadStats = async () => {
    try {
      setLoading(true)
      const data = await getMonthlyStats(
        card.id,
        `${dateFrom}T00:00:00`,
        `${dateTo}T23:59:59`
      )
      setStats(data)
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadStats() }, [card.id])

  return (
    <>
      <div className="page-header">
        <div>
          <div className="back-btn" onClick={onBack}>← Назад до транзакцій</div>
          <div className="page-title">Статистика</div>
          <div className="page-sub">{card.cardType} · {card.currency}</div>
        </div>
      </div>

      <div className="page-body">
        {/* Фільтри */}
        <div style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', padding: 20, marginBottom: 20
        }}>
          <div className="section-title">Період</div>
          <div className="form-row" style={{ marginBottom: 12 }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">З</label>
              <input type="date" className="form-input" value={dateFrom}
                onChange={e => setDateFrom(e.target.value)} />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">ПО</label>
              <input type="date" className="form-input" value={dateTo}
                onChange={e => setDateTo(e.target.value)} />
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={loadStats}>
            Застосувати
          </button>
        </div>

        {/* Контент */}
        {loading ? <LoadingOverlay /> : !stats ? (
          <div className="empty-state">
            <div className="empty-icon">📊</div>
            <div>Немає даних за вказаний період</div>
          </div>
        ) : (
          <>
            {/* Зведення */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
              <div className="stat-box">
                <div className="stat-label">Надходження</div>
                <div className="stat-value" style={{ color: 'var(--accent)' }}>
                  {fmtAmount(stats.totalIncome ?? stats.totalCredit ?? 0)}
                </div>
              </div>
              <div className="stat-box">
                <div className="stat-label">Витрати</div>
                <div className="stat-value" style={{ color: 'var(--red)' }}>
                  {fmtAmount(stats.totalExpenses ?? stats.totalDebit ?? 0)}
                </div>
              </div>
              <div className="stat-box">
                <div className="stat-label">Транзакцій</div>
                <div className="stat-value">
                  {stats.transactionCount ?? stats.totalTransactions ?? 0}
                </div>
              </div>
            </div>

            {/* Категорії */}
            {stats.categoryBreakdown && Object.keys(stats.categoryBreakdown).length > 0 && (
              <div style={{
                background: 'var(--bg2)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius)', padding: 20
              }}>
                <div className="section-title">Витрати за категоріями</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {Object.entries(stats.categoryBreakdown).map(([cat, amount]) => (
                    <div key={cat} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '10px 12px', background: 'var(--bg3)',
                      borderRadius: 'var(--radius2)', border: '1px solid var(--border)'
                    }}>
                      <span style={{ fontSize: 13, color: 'var(--text2)' }}>{cat}</span>
                      <span style={{ fontSize: 13, color: 'var(--text)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                        {fmtAmount(amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </>
  )
}