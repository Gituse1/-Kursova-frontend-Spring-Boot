export function Sidebar({ page, setPage, selectedCard, user, onLogout }) {
  const initials = user?.username?.[0]?.toUpperCase() || '?'

  const nav = [
    { id: 'cards', icon: '💳', label: 'Мої картки' },
    { id: 'profile', icon: '◎', label: 'Профіль' },
  ]

  return (
    <div style={{
      width: 220, minWidth: 220,
      background: 'var(--bg2)',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      padding: '0', zIndex: 10
    }}>
      <div style={{ 
        padding: '0 20px', 
        height: '100px', 
        display: 'flex', 
        alignItems: 'center', 
        borderBottom: '1px solid var(--border)', 
        flexShrink: 0
      }}>
        <div style={{
          fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 15, color: 'var(--accent)', letterSpacing: '-0.5px'
        }}>
          CardStatement
          <span style={{ color: 'var(--text2)', fontWeight: 400, fontSize: 11, display: 'block', marginTop: 2 }}>v1.0</span>
        </div>
      </div>

      <div style={{ padding: '12px 12px', flex: 1 }}>
        <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0 8px', marginBottom: 6 }}>
          Навігація
        </div>
        {nav.map(n => (
          <div key={n.id}
            onClick={() => setPage(n.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '9px 10px', borderRadius: 'var(--radius2)',
              cursor: 'pointer', fontSize: 13,
              color: page === n.id ? 'var(--accent)' : 'var(--text2)',
              background: page === n.id ? 'var(--accent-dim)' : 'transparent',
              border: page === n.id ? '1px solid rgba(79,255,176,0.15)' : '1px solid transparent',
              marginBottom: 2
            }}>
            <span>{n.icon}</span>
            {n.label}
          </div>
        ))}

        {selectedCard && (
          <>
            <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0 8px', marginBottom: 6, marginTop: 16 }}>
              Картка
            </div>
            {[
              { id: 'transactions', icon: '↕', label: 'Транзакції' },
              { id: 'statement', icon: '📄', label: 'Виписка' },
              { id: 'history', icon: '📋', label: 'Історія виписок' },
            ].map(n => (
              <div key={n.id}
                onClick={() => setPage(n.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '9px 10px', borderRadius: 'var(--radius2)',
                  cursor: 'pointer', fontSize: 13,
                  color: page === n.id ? 'var(--accent)' : 'var(--text2)',
                  background: page === n.id ? 'var(--accent-dim)' : 'transparent',
                  border: page === n.id ? '1px solid rgba(79,255,176,0.15)' : '1px solid transparent',
                  marginBottom: 2
                }}>
                <span>{n.icon}</span>
                {n.label}
              </div>
            ))}
          </>
        )}
      </div>

      <div style={{ padding: '16px 12px', borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 10, borderRadius: 'var(--radius2)' }}>
          <div style={{
            width: 30, height: 30, background: 'var(--accent-dim)',
            border: '1px solid rgba(79,255,176,0.3)', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, color: 'var(--accent)', fontWeight: 600
          }}>{initials}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, color: 'var(--text)', fontWeight: 500 }}>{user?.username || 'Користувач'}</div>
            <div style={{ fontSize: 10, color: 'var(--text3)' }}>Клієнт банку</div>
          </div>
          <div onClick={onLogout} title="Вийти" style={{ fontSize: 14, color: 'var(--text3)', cursor: 'pointer', padding: 4 }}>⏻</div>
        </div>
      </div>
    </div>
  )
}