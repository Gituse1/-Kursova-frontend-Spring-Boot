export function Spinner() {
  return <span className="loading-spinner" />
}

export function LoadingOverlay() {
  return (
    <div className="loading-overlay">
      <span className="loading-spinner" />
      <span>Завантаження...</span>
    </div>
  )
}