import { useState, useEffect } from 'react'
import { getProfile, updateProfile, changePassword } from '../api/users'
import { Spinner } from '../components/Spinner'

export default function ProfilePage({ user, toast }) {
  const [profile, setProfile] = useState({ username: user?.username || '', email: user?.email || '', firstName: '', lastName: '' })
  const [pwdForm, setPwdForm] = useState({ oldPassword: '', newPassword: '', confirmNew: '' })
  const [profileLoading, setProfileLoading] = useState(false)
  const [pwdLoading, setPwdLoading] = useState(false)
  const [pwdError, setPwdError] = useState('')

  useEffect(() => {
    getProfile()
      .then(d => setProfile(p => ({ ...p, ...d })))
      .catch(() => {})
  }, [])

  const saveProfile = async () => {
    setProfileLoading(true)
    try {
      await updateProfile(profile)
      toast('Профіль оновлено')
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      setProfileLoading(false)
    }
  }

  const handleChangePassword = async () => {
    if (pwdForm.newPassword !== pwdForm.confirmNew) { setPwdError('Паролі не збігаються'); return }
    if (pwdForm.newPassword.length < 6) { setPwdError('Мінімум 6 символів'); return }
    setPwdError('')
    setPwdLoading(true)
    try {
      await changePassword(pwdForm.oldPassword, pwdForm.newPassword)
      toast('Пароль змінено')
      setPwdForm({ oldPassword: '', newPassword: '', confirmNew: '' })
    } catch (e) {
      setPwdError(e.message)
    } finally {
      setPwdLoading(false)
    }
  }

  const initials = (profile.firstName?.[0] || profile.username?.[0] || '?').toUpperCase()

  return (
    <>
      <div className="page-header">
        <div className="page-title">Профіль</div>
      </div>

      <div className="page-body">
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 20 }}>
          <div style={{
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius)', padding: 24, textAlign: 'center'
          }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'var(--accent-dim)', border: '2px solid rgba(79,255,176,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700,
              color: 'var(--accent)', margin: '0 auto 14px'
            }}>{initials}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700 }}>
              {profile.username}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 4 }}>
              {profile.email}
            </div>
          </div>

          <div>
            <div style={{
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius)', padding: 24, marginBottom: 16
            }}>
              <div className="section-title">Особисті дані</div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">ІМ'Я</label>
                  <input className="form-input" placeholder="Іван"
                    value={profile.firstName || ''}
                    onChange={e => setProfile({ ...profile, firstName: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">ПРІЗВИЩЕ</label>
                  <input className="form-input" placeholder="Петренко"
                    value={profile.lastName || ''}
                    onChange={e => setProfile({ ...profile, lastName: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">EMAIL</label>
                <input className="form-input" type="email"
                  value={profile.email || ''}
                  onChange={e => setProfile({ ...profile, email: e.target.value })} />
              </div>
              <button className="btn btn-ghost" onClick={saveProfile} disabled={profileLoading}>
                {profileLoading ? <Spinner /> : null} Зберегти зміни
              </button>
            </div>

            <div style={{
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius)', padding: 24
            }}>
              <div className="section-title">Зміна пароля</div>
              <div className="form-group">
                <label className="form-label">ПОТОЧНИЙ ПАРОЛЬ</label>
                <input className="form-input" type="password" placeholder="••••••••"
                  value={pwdForm.oldPassword}
                  onChange={e => setPwdForm({ ...pwdForm, oldPassword: e.target.value })} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">НОВИЙ ПАРОЛЬ</label>
                  <input className="form-input" type="password" placeholder="••••••••"
                    value={pwdForm.newPassword}
                    onChange={e => setPwdForm({ ...pwdForm, newPassword: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">ПІДТВЕРДЖЕННЯ</label>
                  <input className="form-input" type="password" placeholder="••••••••"
                    value={pwdForm.confirmNew}
                    onChange={e => setPwdForm({ ...pwdForm, confirmNew: e.target.value })} />
                </div>
              </div>
              {pwdError && <div className="form-error" style={{ marginBottom: 10 }}>{pwdError}</div>}
              <button className="btn btn-ghost" onClick={handleChangePassword} disabled={pwdLoading}>
                {pwdLoading ? <Spinner /> : null} Змінити пароль
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}