export function maskCard(n) {
  if (!n) return '•••• •••• •••• ••••'
  const s = n.replace(/\s/g, '')
  return `${s.slice(0,4)} ${s.slice(4,8)} •••• ${s.slice(-4)}`
}

export function fmtAmount(v) {
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH'
  }).format(v ?? 0)
}

export function fmtDate(d) {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('uk-UA', {
    day: '2-digit', month: '2-digit', year: 'numeric'
  })
}

export function fmtDateTime(d) {
  if (!d) return '—'
  return new Date(d).toLocaleString('uk-UA', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  })
}

export function formatExpiry(mmyy) {
  if (!mmyy) return null
  const [mm, yy] = mmyy.split('/')
  if (!mm || !yy) return null
  return `20${yy}-${mm}-01`
}