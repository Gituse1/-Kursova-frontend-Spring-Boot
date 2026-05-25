import { useState, useEffect } from 'react'
import { getCards, createCard } from '../api/cards'
import { Modal } from '../components/Modal'
import { Spinner, LoadingOverlay } from '../components/Spinner'
import { fmtAmount, formatExpiry } from '../utils/format'

export default function CardsPage({ onSelectCard, toast }) {
  const [cards, setCards] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newCard, setNewCard] = useState({ cardType: '', expiryDate: '', accountBalance: 0, currency: 'UAH' })
  const [addLoading, setAddLoading] = useState(false)

  const load = async () => {
    try {
      const data = await getCards()
      setCards(data || [])
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const addCard = async () => {
    if (!newCard.cardType) return
    setAddLoading(true)
    try {
      await createCard({
        ...newCard,
        expiryDate: formatExpiry(newCard.expiryDate)
      })
      toast('Картку додано')
      setShowAddModal(false)
      setNewCard({ cardType: '', expiryDate: '', accountBalance: 0, currency: 'UAH' })
      load()
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      setAddLoading(false)
    }
  }

  const totalBalance = cards
    .filter(c => c.status === 'ACTIVE')
    .reduce((s, c) => s + (c.accountBalance || 0), 0)

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Мої картки</div>
          <div className="page-sub">{cards.length} карток · Активний баланс: {fmtAmount(totalBalance)}</div>
        </div>
        <button className="btn btn-ghost" onClick={() => setShowAddModal(true)}>+ Додати картку</button>
      </div>

      <div className="page-body">
        {loading ? <LoadingOverlay /> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
            {cards.map(card => (
              <div key={card.id}
                onClick={() => onSelectCard(card)}
                style={{
                  background: 'linear-gradient(135deg, var(--bg3) 0%, #1e1e30 100%)',
                  border: `1px solid ${card.status === 'BLOCKED' ? 'rgba(255,79,107,0.2)' : 'var(--border2)'}`,
                  borderRadius: 16, padding: 24, cursor: 'pointer',
                  transition: 'all 0.2s', position: 'relative', overflow: 'hidden'
                }}>
                <span className={`card-status-badge status-${card.status}`}
                  style={{ position: 'absolute', top: 16, right: 16 }}>
                  {card.status}
                </span>
                <div style={{
                  width: 36, height: 26,
                  background: 'linear-gradient(135deg, var(--yellow) 0%, #e0a800 100%)',
                  borderRadius: 4, marginBottom: 20
                }} />
                <div style={{ fontSize: 14, letterSpacing: '0.12em', marginBottom: 16 }}>
                  {card.cardType} · {card.currency}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <div>
                    <div style={{ fontSize: 10, color: 'var(--text3)', marginTop: 2 }}>
                      {card.expiryDate ? card.expiryDate.slice(5, 7) + '/' + card.expiryDate.slice(2, 4) : '••/••'}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700 }}>
                      {fmtAmount(card.accountBalance)}
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--text3)' }}>БАЛАНС</div>
                  </div>
                </div>
              </div>
            ))}

            <div onClick={() => setShowAddModal(true)}
              style={{
                border: '1px dashed var(--border2)', borderRadius: 16,
                padding: 24, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                gap: 10, cursor: 'pointer', color: 'var(--text3)',
                transition: 'all 0.2s', minHeight: 160, background: 'transparent'
              }}>
              <div style={{ fontSize: 24 }}>＋</div>
              <span style={{ fontSize: 13 }}>Нова картка</span>
            </div>
          </div>
        )}
      </div>

      {showAddModal && (
        <Modal title="Додати картку" onClose={() => setShowAddModal(false)}
          actions={<>
            <button className="btn btn-ghost" onClick={() => setShowAddModal(false)}>Скасувати</button>
            <button className="btn btn-primary" style={{ width: 'auto' }} onClick={addCard} disabled={addLoading}>
              {addLoading ? <Spinner /> : null} Додати
            </button>
          </>}>
          <div className="form-group">
            <label className="form-label">ТИП КАРТКИ</label>
            <select className="form-select" value={newCard.cardType} onChange={e => setNewCard({ ...newCard, cardType: e.target.value })}>
              <option value="">Оберіть тип</option>
              <option value="VISA">VISA</option>
              <option value="MASTERCARD">MASTERCARD</option>
            </select>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">ТЕРМІН ДІЇ</label>
              <input className="form-input" placeholder="MM/YY" value={newCard.expiryDate}
                onChange={e => setNewCard({ ...newCard, expiryDate: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">ВАЛЮТА</label>
              <select className="form-select" value={newCard.currency} onChange={e => setNewCard({ ...newCard, currency: e.target.value })}>
                <option value="UAH">UAH</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">ПОЧАТКОВИЙ БАЛАНС</label>
            <input className="form-input" type="number" placeholder="0"
              value={newCard.accountBalance}
              onChange={e => setNewCard({ ...newCard, accountBalance: parseFloat(e.target.value) || 0 })} />
          </div>
        </Modal>
      )}
    </>
  )
}