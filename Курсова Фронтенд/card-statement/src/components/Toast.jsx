export function ToastContainer({ toasts }) {
  return (
    <div style={{
      position: 'fixed', bottom: 20, right: 20,
      zIndex: 200, display: 'flex', flexDirection: 'column', gap: 8
    }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background: 'var(--bg2)',
          border: `1px solid ${t.type === 'success' ? 'rgba(79,255,176,0.3)' : 'rgba(255,79,107,0.3)'}`,
          borderRadius: 'var(--radius2)',
          padding: '12px 16px',
          display: 'flex', alignItems: 'center', gap: 10,
          fontSize: 13, maxWidth: 300,
          animation: 'slideIn 0.2s ease'
        }}>
          <span>{t.type === 'success' ? '✓' : '✕'}</span>
          {t.msg}
        </div>
      ))}
    </div>
  )
}