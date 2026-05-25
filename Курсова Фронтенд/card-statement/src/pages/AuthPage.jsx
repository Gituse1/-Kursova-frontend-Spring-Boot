import { useState } from 'react'
import { Spinner } from '../components/Spinner'

export default function AuthPage({ onLogin, onRegister, toast }) {
  const [tab, setTab] = useState('login')
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }))
    setErrors(e => ({ ...e, [k]: '' }))
    setApiError('')
  }

  const validate = () => {
    const e = {}
    if (!form.username.trim()) e.username = "Введіть ім'я користувача"
    if (!form.password) e.password = 'Введіть пароль'
    if (tab === 'register') {
      if (!form.email.includes('@')) e.email = 'Невірний email'
      if (form.password !== form.confirmPassword) e.confirmPassword = 'Паролі не збігаються'
      if (form.password.length < 6) e.password = 'Мінімум 6 символів'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async () => {
    if (!validate()) return
    setLoading(true)
    setApiError('')
    try {
      if (tab === 'login') {
        await onLogin(form.username, form.password)
      } else {
        await onRegister(form.username, form.email, form.password)
      }
    } catch (e) {
      setApiError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20, position: 'relative', overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(79,255,176,0.07) 0%, transparent 60%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize: '40px 40px', opacity: 0.3, pointerEvents: 'none'
      }} />

      <div style={{
        width: '100%', maxWidth: 420,
        background: 'var(--bg2)', border: '1px solid var(--border2)',
        borderRadius: 16, padding: 36, position: 'relative', zIndex: 1
      }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, color: 'var(--accent)', marginBottom: 6 }}>
          CardStatement
        </div>
        <div style={{ color: 'var(--text3)', fontSize: 12, marginBottom: 28 }}>
          Система виписок по картковому рахунку
        </div>

        <div style={{ display: 'flex', background: 'var(--bg3)', borderRadius: 'var(--radius2)', padding: 3, marginBottom: 24 }}>
          {['login', 'register'].map(t => (
            <div key={t}
              onClick={() => { setTab(t); setErrors({}); setApiError('') }}
              style={{
                flex: 1, padding: 8, textAlign: 'center', borderRadius: 6,
                cursor: 'pointer', fontSize: 13,
                color: tab === t ? 'var(--accent)' : 'var(--text2)',
                background: tab === t ? 'var(--bg2)' : 'transparent',
                border: tab === t ? '1px solid rgba(79,255,176,0.2)' : '1px solid transparent'
              }}>
              {t === 'login' ? 'Вхід' : 'Реєстрація'}
            </div>
          ))}
        </div>

        <div className="form-group">
          <label className="form-label">ІМ'Я КОРИСТУВАЧА</label>
          <input
            className={`form-input ${errors.username ? 'error' : ''}`}
            placeholder="testuser"
            value={form.username}
            onChange={e => set('username', e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submit()}
          />
          {errors.username && <div className="form-error">{errors.username}</div>}
        </div>

        {tab === 'register' && (
          <div className="form-group">
            <label className="form-label">EMAIL</label>
            <input
              className={`form-input ${errors.email ? 'error' : ''}`}
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={e => set('email', e.target.value)}
            />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>
        )}

        <div className="form-group">
          <label className="form-label">ПАРОЛЬ</label>
          <input
            className={`form-input ${errors.password ? 'error' : ''}`}
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={e => set('password', e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submit()}
          />
          {errors.password && <div className="form-error">{errors.password}</div>}
        </div>

        {tab === 'register' && (
          <div className="form-group">
            <label className="form-label">ПІДТВЕРДІТЬ ПАРОЛЬ</label>
            <input
              className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
              type="password"
              placeholder="••••••••"
              value={form.confirmPassword}
              onChange={e => set('confirmPassword', e.target.value)}
            />
            {errors.confirmPassword && <div className="form-error">{errors.confirmPassword}</div>}
          </div>
        )}

        {apiError && (
          <div style={{
            color: 'var(--red)', fontSize: 12, marginBottom: 12,
            padding: '10px 12px', background: 'var(--red-dim)', borderRadius: 6
          }}>{apiError}</div>
        )}

        <button className="btn btn-primary" onClick={submit} disabled={loading}>
          {loading ? <Spinner /> : null}
          {tab === 'login' ? 'Увійти' : 'Зареєструватись'}
        </button>
      </div>
    </div>
  )
}