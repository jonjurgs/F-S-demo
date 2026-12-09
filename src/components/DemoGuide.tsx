import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Icon } from './Icon'
import { useDemo } from '../state'

const STOPS: { group: string; items: [string, string][] }[] = [
  { group: '1 · Arrive', items: [['Article with map teaser', '/'], ['My profile (member)', '/profile'], ['Member email update', '/email']] },
  { group: '2 · Explore the map', items: [['Map', '/map'], ['Member outing card', '/map?pin=day-on-the-afterbay'], ['Gear pin · affiliate', '/map?pin=gear-scuds'], ['Related article', '/map?pin=article-godfather'], ['Guides & lodging', '/map?pin=lodging']] },
  { group: '3 · Member’s outing', items: [['Float to 13 Mile', '/outing/float-to-13-mile']] },
  { group: '4 · Create my outing', items: [['Step 1 · Start', '/create/1'], ['Step 9 · Post', '/create/9'], ['Followers email', '/email/followers']] },
]

/** Floating helper for reviewers: jump to any journey screen and switch guest/member. */
export function DemoGuide() {
  const [open, setOpen] = useState(false)
  const { member, setMember, reset } = useDemo()
  const nav = useNavigate()
  return (
    <div className={`demo-guide ${open ? 'is-open' : ''}`}>
      {open && (
        <div className="demo-panel">
          <div className="demo-mode">
            <span>Viewing as</span>
            <button className={!member ? 'is-on' : ''} onClick={() => setMember(false)}>Guest</button>
            <button className={member ? 'is-on' : ''} onClick={() => setMember(true)}>Member</button>
          </div>
          {STOPS.map((s) => (
            <div key={s.group}>
              <h4>{s.group}</h4>
              {s.items.map(([t, to]) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => {
                    if ((to.startsWith('/create') || to === '/profile' || to === '/email') && !member) setMember(true)
                    setOpen(false)
                  }}
                >
                  {t}
                </Link>
              ))}
            </div>
          ))}
          <button className="demo-reset" onClick={() => { reset(); nav('/'); setOpen(false) }}>Reset demo</button>
        </div>
      )}
      <button className="demo-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
        <Icon name={open ? 'close' : 'map-pin'} size={16} /> Demo guide
      </button>
    </div>
  )
}
