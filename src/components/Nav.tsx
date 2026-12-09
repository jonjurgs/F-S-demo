import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Icon } from './Icon'
import { Logo } from './ui'
import { useDemo } from '../state'
import { ME } from '../data'

const SECTIONS = ['Hunting', 'Fishing', 'Conservation', 'Gear']

function useOutside(onOut: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onOut()
    }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [onOut])
  return ref
}

/** Nav/Top bar — Guest and Member states, Desktop / Tablet / Mobile breakpoints. */
export function Nav() {
  const { member, points, openJoin, setMember } = useDemo()
  const [menu, setMenu] = useState<null | 'plan' | 'merch' | 'me'>(null)
  const [drawer, setDrawer] = useState(false)
  const nav = useNavigate()
  const loc = useLocation()
  const ref = useOutside(() => setMenu(null))

  useEffect(() => {
    setMenu(null)
    setDrawer(false)
  }, [loc.pathname])

  const planOuting = () => (member ? nav('/create/1') : openJoin('/create/1'))

  return (
    <header className="nav" ref={ref}>
      <button className="nav-burger" onClick={() => setDrawer((v) => !v)} aria-label="Menu" aria-expanded={drawer}>
        <Icon name={drawer ? 'close' : 'menu'} />
      </button>
      <Link to="/" className="nav-logo" aria-label="Field & Stream home">
        <Logo />
      </Link>
      <nav className="nav-links" aria-label="Sections">
        {SECTIONS.map((s) => (
          <Link key={s} to={s === 'Fishing' ? '/' : '#'} onClick={(e) => s !== 'Fishing' && e.preventDefault()}>
            {s}
          </Link>
        ))}
        <div className="nav-dd">
          <button onClick={() => setMenu(menu === 'merch' ? null : 'merch')} aria-expanded={menu === 'merch'}>
            Merch <Icon name="chevron-down" size={14} strokeWidth={3} />
          </button>
          {menu === 'merch' && (
            <div className="nav-menu">
              <a href="#" onClick={(e) => e.preventDefault()}>F&S Store</a>
              <a href="#" onClick={(e) => e.preventDefault()}>Hats & apparel</a>
            </div>
          )}
        </div>
        <div className="nav-dd">
          <button onClick={() => setMenu(menu === 'plan' ? null : 'plan')} aria-expanded={menu === 'plan'}>
            Plan an outing | Fishing <Icon name="chevron-down" size={14} strokeWidth={3} />
          </button>
          {menu === 'plan' && (
            <div className="nav-menu">
              <NavLink to="/map">Bighorn River map</NavLink>
              <button onClick={planOuting}>Create my outing</button>
              <NavLink to={member ? '/profile' : '/map'} onClick={(e) => { if (!member) { e.preventDefault(); openJoin('/profile') } }}>My fishing outings</NavLink>
            </div>
          )}
        </div>
      </nav>
      <div className="nav-user">
        {member ? (
          <div className="nav-dd">
            <button className="nav-me" onClick={() => setMenu(menu === 'me' ? null : 'me')} aria-expanded={menu === 'me'}>
              <span className="nav-hi">Hi {ME.name.split(' ')[0]}!</span>
              <img src={ME.avatar} alt="" className="nav-avatar" />
              <span className="nav-pts">
                {points.toLocaleString()}
                <span className="nav-pts-label"> pts</span>
              </span>
            </button>
            {menu === 'me' && (
              <div className="nav-menu nav-menu-right">
                <NavLink to="/profile">My profile</NavLink>
                <NavLink to="/email">Email update</NavLink>
                <button onClick={() => { setMember(false); nav('/') }}>Sign out</button>
              </div>
            )}
          </div>
        ) : (
          <button className="nav-join" onClick={() => openJoin(loc.pathname === '/' ? '/map' : loc.pathname)}>
            <span className="nav-hi">Join now!</span>
            <span className="nav-user-icon">
              <Icon name="user" size={16} />
            </span>
          </button>
        )}
      </div>
      {drawer && (
        <div className="nav-drawer">
          {SECTIONS.map((s) => (
            <Link key={s} to="/">{s}</Link>
          ))}
          <Link to="/map">Plan an outing · Bighorn map</Link>
          <button onClick={planOuting}>Create my outing</button>
          {member ? <Link to="/profile">My profile</Link> : <button onClick={() => openJoin('/map')}>Join now</button>}
        </div>
      )}
    </header>
  )
}
