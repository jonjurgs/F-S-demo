import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from './Icon'
import { Logo } from './ui'
import { useDemo } from '../state'
import { img } from '../data'

/** Join F&S PLUS modal — shown when a guest taps Plan An Outing, Use this Outing, or Join now. */
export function JoinModal() {
  const { joinOpen, closeJoin, setMember, joinNext } = useDemo()
  const [email, setEmail] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  useEffect(() => {
    if (!joinOpen) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && closeJoin()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [joinOpen, closeJoin])

  if (!joinOpen) return null

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setErr('Enter an email address, like you@example.com')
      return
    }
    setMember(true)
    closeJoin()
    setEmail('')
    setErr('')
    nav(joinNext)
  }

  return (
    <div className="modal-scrim" onMouseDown={(e) => e.target === e.currentTarget && closeJoin()}>
      <div className="join" role="dialog" aria-modal="true" aria-labelledby="join-title">
        <div className="join-hero" style={{ backgroundImage: `url(${img('angler-sunrise.jpg')})` }}>
          <button className="join-close" onClick={closeJoin} aria-label="Close">
            <Icon name="close" size={20} />
          </button>
          <div className="join-brand">
            <Logo />
            <span className="join-plus">PLUS</span>
          </div>
        </div>
        <form className="join-body" onSubmit={submit} noValidate>
          <h2 id="join-title">We are excited to have you join!</h2>
          <p className="muted">Create a free F&S PLUS account to save your outing on the Bighorn map, follow other anglers and earn points.</p>
          <ul className="join-perks">
            {['Pin your outings on the map', 'Copy any member’s trip in one tap', 'Earn points toward gear deals'].map((t) => (
              <li key={t}>
                <Icon name="check" size={16} strokeWidth={3} /> {t}
              </li>
            ))}
          </ul>
          <label className="field">
            <span>Email address</span>
            <input type="email" autoFocus placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!err} />
            {err && <small className="field-err">{err}</small>}
          </label>
          <button type="submit" className="btn btn-accent btn-L btn-block">
            Continue
          </button>
          <p className="join-legal">By continuing you agree to the Terms and Privacy Policy.</p>
          <div className="join-upsell">
            <Icon name="award" size={20} />
            <div>
              <strong>Go further with OutdoorLife Pro</strong>
              <p className="muted">Premium articles, offline maps and member gear discounts. $4.99/mo.</p>
            </div>
            <a href="#" onClick={(e) => e.preventDefault()}>Learn more</a>
          </div>
        </form>
      </div>
    </div>
  )
}
