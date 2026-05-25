import { useState, useEffect, useCallback, useRef } from 'react'
import { getTransactions } from '../api/transactions'
import { updateCardStatus } from '../api/cards'
import { Modal } from '../components/Modal'
import { LoadingOverlay } from '../components/Spinner'
import { fmtAmount, fmtDateTime } from '../utils/format'

function SelectWithSearch({ label, value, onChange, options }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const ref = useRef(null)

  const filtered = options.filter(o =>
    o.toLowerCase().includes(search.toLowerCase())
  )

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const select = (val) => {
    onChange(val)
    setOpen(false)
    setSearch('')
  }

  const clear = (e) => {
    e.stopPropagation()
    onChange('')
    setSearch('')
  }

  const inputStyle = {
    background: 'var(--bg3)', border: '1px solid var(--border2)',
    borderRadius: 6, padding: '7px 10px', color: 'var(--text)',
    fontFamily: 'var(--font-mono)', fontSize: 12, outline: 'none',
    minWidth: 140, cursor: 'pointer', display: 'flex',
    alignItems: 'center', justifyContent: 'space-between', gap: 6,
    userSelect: 'none'
  }

  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: 5, position: 'relative' }}>
      <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '0.05em' }}>{label}</div>
      <div style={{ ...inputStyle, borderColor: open ? 'var(--accent)' : 'var(--border2)' }}
        onClick={() => setOpen(o => !o)}>
        <span style={{ color: value ? 'var(--text)' : 'var(--text3)' }}>
          {value || 'Всі'}
        </span>
        <span style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          {value && (
            <span onClick={clear} style={{ color: 'var(--text3)', fontSize: 11, lineHeight: 1 }}>✕</span>
          )}
          <span style={{ color: 'var(--text3)', fontSize: 10 }}>{open ? '▲' : '▼'}</span>
        </span>
      </div>

      {open && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, zIndex: 100,
          background: 'var(--bg2)', border: '1px solid var(--border2)',
          borderRadius: 8, minWidth: 180, maxHeight: 260,
          display: 'flex', flexDirection: 'column',
          boxShadow: '0 8px 24px rgba(0,0,0,0.4)', marginTop: 4
        }}>
          {options.length > 8 && (
            <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--border)' }}>
              <input
                autoFocus
                type="text"
                placeholder="Пошук..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                  width: '100%', background: 'var(--bg3)',
                  border: '1px solid var(--border2)', borderRadius: 5,
                  padding: '6px 9px', color: 'var(--text)',
                  fontFamily: 'var(--font-mono)', fontSize: 12, outline: 'none'
                }}
              />
            </div>
          )}
          <div style={{ overflowY: 'auto', maxHeight: 200 }}>
            <div
              onClick={() => select('')}
              style={{
                padding: '8px 12px', fontSize: 12, cursor: 'pointer',
                color: !value ? 'var(--accent)' : 'var(--text2)',
                background: !value ? 'var(--accent-dim)' : 'transparent'
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
              onMouseLeave={e => e.currentTarget.style.background = !value ? 'var(--accent-dim)' : 'transparent'}
            >
              Всі
            </div>
            {filtered.length === 0 ? (
              <div style={{ padding: '8px 12px', fontSize: 12, color: 'var(--text3)' }}>
                Нічого не знайдено
              </div>
            ) : (
              filtered.map(o => (
                <div
                  key={o}
                  onClick={() => select(o)}
                  style={{
                    padding: '8px 12px', fontSize: 12, cursor: 'pointer',
                    color: value === o ? 'var(--accent)' : 'var(--text)',
                    background: value === o ? 'var(--accent-dim)' : 'transparent'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
                  onMouseLeave={e => e.currentTarget.style.background = value === o ? 'var(--accent-dim)' : 'transparent'}
                >
                  {o}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// Повзунок діапазону сум
function RangeSlider({ label, min, max, valueMin, valueMax, onChange }) {
  const rangeRef = useRef(null)

  // Відсоток для підсвічування треку між двома повзунками
  const pctMin = max > 0 ? (valueMin / max) * 100 : 0
  const pctMax = max > 0 ? (valueMax / max) * 100 : 100

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5, minWidth: 180 }}>
      <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '0.05em' }}>{label}</div>

      {/* Підписи поточних значень */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text2)' }}>
        <span>{valueMin > 0 ? fmtAmount(valueMin) : 'від 0'}</span>
        <span>{valueMax < max ? fmtAmount(valueMax) : 'без обмежень'}</span>
      </div>

      {/* Трек з двома повзунками */}
      <div ref={rangeRef} style={{ position: 'relative', height: 20, display: 'flex', alignItems: 'center' }}>
        {/* Фоновий трек */}
        <div style={{
          position: 'absolute', left: 0, right: 0, height: 4,
          background: 'var(--border2)', borderRadius: 2
        }} />
        {/* Підсвічений діапазон */}
        <div style={{
          position: 'absolute', height: 4, borderRadius: 2,
          background: 'var(--accent)',
          left: `${pctMin}%`,
          right: `${100 - pctMax}%`
        }} />

        {/* Повзунок мінімуму */}
        <input
          type="range"
          min={min}
          max={max}
          value={valueMin}
          onChange={e => {
            const v = Number(e.target.value)
            if (v <= valueMax) onChange(v, valueMax)
          }}
          style={{
            position: 'absolute', width: '100%',
            appearance: 'none', background: 'transparent',
            pointerEvents: 'auto', height: 4, outline: 'none',
            cursor: 'pointer', zIndex: valueMin > max * 0.9 ? 5 : 3
          }}
        />

        {/* Повзунок максимуму */}
        <input
          type="range"
          min={min}
          max={max}
          value={valueMax}
          onChange={e => {
            const v = Number(e.target.value)
            if (v >= valueMin) onChange(valueMin, v)
          }}
          style={{
            position: 'absolute', width: '100%',
            appearance: 'none', background: 'transparent',
            pointerEvents: 'auto', height: 4, outline: 'none',
            cursor: 'pointer', zIndex: 4
          }}
        />
      </div>
    </div>
  )
}

export default function TransactionsPage({ card, onBack, onStatement, onStats, toast }) {
  const [txs, setTxs] = useState([])
  const [allTxs, setAllTxs] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [showStatusModal, setShowStatusModal] = useState(false)
  const [newStatus, setNewStatus] = useState(card.status)
  const [maxAmount, setMaxAmount] = useState(10000)
  const [rangeMin, setRangeMin] = useState(0)
  const [rangeMax, setRangeMax] = useState(10000)
  const [filters, setFilters] = useState({
    dateFrom: '', dateTo: '', transactionType: '',
    status: '', category: '', amountMin: '', amountMax: '', merchantName: ''
  })

  const setFilter = (k, v) => setFilters(f => ({ ...f, [k]: v }))

  const categories = [...new Set(
    allTxs.map(t => t.category).filter(Boolean).map(c => c.toLowerCase())
  )].sort()

  const merchants = [...new Set(
    allTxs.map(t => t.merchantName).filter(Boolean).map(m => m.toLowerCase())
  )].sort()

  // Завантажуємо всі транзакції для побудови списків і максимальної суми
  useEffect(() => {
    getTransactions(card.id, { page: 0, size: 1000 })
      .then(data => {
        const content = data.content || data || []
        setAllTxs(content)

        const max = content.reduce((m, t) => Math.max(m, t.amount || 0), 0)
        const ceiling = Math.ceil(max * 1.1) // +10%
        setMaxAmount(ceiling)
        setRangeMax(ceiling)
      })
      .catch(() => {})
  }, [card.id])

  const handleRangeChange = (min, max) => {
    setRangeMin(min)
    setRangeMax(max)
    // Передаємо в фільтри: 0 і ceiling означають "без обмежень"
    setFilters(f => ({
      ...f,
      amountMin: min > 0 ? String(min) : '',
      amountMax: max < maxAmount ? String(max) : ''
    }))
  }

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const params = { page, size: 20 }
      Object.entries(filters).forEach(([k, v]) => {
        if (v) params[k] = typeof v === 'string' ? v.toLowerCase() : v
      })
      const data = await getTransactions(card.id, params)
      setTxs(data.content || data || [])
      setTotalPages(data.totalPages || 1)
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      setLoading(false)
    }
  }, [card.id, page, filters])

  useEffect(() => { load() }, [load])

  const updateStatus = async () => {
    try {
      await updateCardStatus(card.id, newStatus)
      toast('Статус оновлено')
      setShowStatusModal(false)
      card.status = newStatus
    } catch (e) {
      toast(e.message, 'error')
    }
  }

  const resetFilters = () => {
    setFilters({ dateFrom: '', dateTo: '', transactionType: '', status: '', category: '', amountMin: '', amountMax: '', merchantName: '' })
    setRangeMin(0)
    setRangeMax(maxAmount)
    setPage(0)
  }

  const creditTotal = txs.filter(t => t.transactionType === 'CREDIT').reduce((s, t) => s + (t.amount || 0), 0)
  const debitTotal = txs.filter(t => t.transactionType === 'DEBIT').reduce((s, t) => s + (t.amount || 0), 0)

  const filterInputStyle = {
    background: 'var(--bg3)', border: '1px solid var(--border2)',
    borderRadius: 6, padding: '7px 10px', color: 'var(--text)',
    fontFamily: 'var(--font-mono)', fontSize: 12, outline: 'none',
    minWidth: 110
  }

  return (
    <>
      <div className="page-header">
        <div style={{ flex: 1 }}>
          <div className="back-btn" onClick={onBack}>← Назад до карток</div>
          <div className="page-title">Транзакції</div>
          <div className="page-sub">{card.cardType} · {card.currency}</div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => setShowStatusModal(true)}>⚙ Статус картки</button>
        <button className="btn btn-ghost btn-sm" onClick={onStatement}>📄 Виписка</button>
        <button className="btn btn-ghost btn-sm" onClick={onStats}>📊 Статистика</button>
      </div>

      <div className="page-body">
        {/* Картка */}
        <div style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', padding: '20px 24px',
          display: 'flex', alignItems: 'center', gap: 20,
          marginBottom: 16, flexWrap: 'wrap'
        }}>
          <div>
            <div style={{ fontSize: 16, letterSpacing: '0.1em' }}>{card.cardType} · {card.currency}</div>
            <div style={{ marginTop: 4 }}>
              <span className={`card-status-badge status-${card.status}`}>{card.status}</span>
            </div>
          </div>
          <div style={{ width: 1, height: 50, background: 'var(--border)' }} />
          <div>
            <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 4 }}>БАЛАНС</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700 }}>
              {fmtAmount(card.accountBalance)}
            </div>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 16 }}>
            <div className="stat-box" style={{ minWidth: 120 }}>
              <div className="stat-label">Надходження</div>
              <div className="stat-value" style={{ color: 'var(--accent)', fontSize: 16 }}>{fmtAmount(creditTotal)}</div>
            </div>
            <div className="stat-box" style={{ minWidth: 120 }}>
              <div className="stat-label">Витрати</div>
              <div className="stat-value" style={{ color: 'var(--red)', fontSize: 16 }}>{fmtAmount(debitTotal)}</div>
            </div>
          </div>
        </div>

        {/* Фільтри */}
        <div style={{
          display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'flex-end',
          padding: 16, background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', marginBottom: 16
        }}>
          {[
            { label: 'ДАТА ВІД', key: 'dateFrom', type: 'date' },
            { label: 'ДАТА ДО', key: 'dateTo', type: 'date' },
          ].map(f => (
            <div key={f.key} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '0.05em' }}>{f.label}</div>
              <input
                type={f.type}
                value={filters[f.key]}
                onChange={e => setFilter(f.key, e.target.value)}
                style={filterInputStyle}
              />
            </div>
          ))}

          {/* Повзунок діапазону сум */}
          <RangeSlider
            label="ДІАПАЗОН СУМИ"
            min={0}
            max={maxAmount}
            valueMin={rangeMin}
            valueMax={rangeMax}
            onChange={handleRangeChange}
          />

          <SelectWithSearch
            label="КАТЕГОРІЯ"
            value={filters.category}
            onChange={v => setFilter('category', v)}
            options={categories}
          />

          <SelectWithSearch
            label="ТОРГОВА ТОЧКА"
            value={filters.merchantName}
            onChange={v => setFilter('merchantName', v)}
            options={merchants}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <div style={{ fontSize: 10, color: 'var(--text3)' }}>ТИП</div>
            <select value={filters.transactionType} onChange={e => setFilter('transactionType', e.target.value)}
              style={{ ...filterInputStyle, appearance: 'none' }}>
              <option value="">Всі</option>
              <option value="DEBIT">DEBIT</option>
              <option value="CREDIT">CREDIT</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <div style={{ fontSize: 10, color: 'var(--text3)' }}>СТАТУС</div>
            <select value={filters.status} onChange={e => setFilter('status', e.target.value)}
              style={{ ...filterInputStyle, appearance: 'none' }}>
              <option value="">Всі</option>
              <option value="COMPLETED">COMPLETED</option>
              <option value="PENDING">PENDING</option>
              <option value="FAILED">FAILED</option>
            </select>
          </div>

          <button className="btn btn-ghost btn-sm" onClick={resetFilters}>✕ Скинути</button>
        </div>

        {/* Таблиця */}
        {loading ? <LoadingOverlay /> : txs.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <div>Транзакцій не знайдено</div>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['ДАТА', 'ОПИС', 'КАТЕГОРІЯ', 'ТОРГОВА ТОЧКА', 'ТИП', 'СТАТУС', 'СУМА'].map(h => (
                    <th key={h} style={{
                      textAlign: h === 'СУМА' ? 'right' : 'left',
                      fontSize: 11, color: 'var(--text3)', letterSpacing: '0.08em',
                      textTransform: 'uppercase', padding: '10px 16px',
                      borderBottom: '1px solid var(--border)', fontWeight: 400
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {txs.map(tx => (
                  <tr key={tx.id}>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: 12, color: 'var(--text3)' }}>
                      {fmtDateTime(tx.transactionDate || tx.createdAt)}
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                      {tx.description || '—'}
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: 13, color: 'var(--text2)' }}>
                      {tx.category || '—'}
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: 13, color: 'var(--text2)' }}>
                      {tx.merchantName || '—'}
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
                      <span style={{
                        fontSize: 11, padding: '2px 7px', borderRadius: 20,
                        background: tx.transactionType === 'CREDIT' ? 'var(--accent-dim)' : 'var(--red-dim)',
                        color: tx.transactionType === 'CREDIT' ? 'var(--accent)' : 'var(--red)'
                      }}>{tx.transactionType}</span>
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
                      <span className={`tx-status status-${tx.status}`}>● {tx.status}</span>
                    </td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', textAlign: 'right' }}>
                      <span style={{
                        fontWeight: 500,
                        color: tx.transactionType === 'CREDIT' ? 'var(--accent)' : 'var(--red)'
                      }}>
                        {tx.transactionType === 'CREDIT' ? '+' : '-'}{fmtAmount(tx.amount)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="pagination">
              <button className="page-btn" disabled={page === 0} onClick={() => setPage(p => p - 1)}>←</button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const p = Math.max(0, Math.min(page - 2 + i, totalPages - 1))
                return (
                  <button key={p} className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>
                    {p + 1}
                  </button>
                )
              })}
              <button className="page-btn" disabled={page >= totalPages - 1} onClick={() => setPage(p => p + 1)}>→</button>
            </div>
          </div>
        )}
      </div>

      {showStatusModal && (
        <Modal title="Змінити статус картки" onClose={() => setShowStatusModal(false)}
          actions={<>
            <button className="btn btn-ghost" onClick={() => setShowStatusModal(false)}>Скасувати</button>
            <button className="btn btn-primary" style={{ width: 'auto' }} onClick={updateStatus}>Зберегти</button>
          </>}>
          <div className="form-group">
            <label className="form-label">НОВИЙ СТАТУС</label>
            <select className="form-select" value={newStatus} onChange={e => setNewStatus(e.target.value)}>
              <option value="ACTIVE">ACTIVE</option>
              <option value="BLOCKED">BLOCKED</option>
              <option value="EXPIRED">EXPIRED</option>
            </select>
          </div>
        </Modal>
      )}
    </>
  )
}