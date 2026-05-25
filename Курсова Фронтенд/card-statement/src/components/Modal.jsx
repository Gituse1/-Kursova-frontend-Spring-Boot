export function Modal({ title, onClose, children, actions }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 100, padding: 20, backdropFilter: 'blur(4px)'
    }} onClick={onClose}>
      <div style={{
        background: 'var(--bg2)', border: '1px solid var(--border2)',
        borderRadius: 16, padding: 28, width: '100%', maxWidth: 440
      }} onClick={e => e.stopPropagation()}>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 18,
          fontWeight: 700, marginBottom: 20
        }}>{title}</div>
        {children}
        {actions && (
          <div style={{ display: 'flex', gap: 10, marginTop: 20, justifyContent: 'flex-end' }}>
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}