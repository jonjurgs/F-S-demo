import { useMemo, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { BighornMap, type MapPin } from '../components/BighornMap'
import { Icon } from '../components/Icon'
import { AddCatchCard, Avatar, Button, Chip, FeaturedCarousel, GearCard, ListingCard, OutingCard, Toast } from '../components/ui'
import { DEMO_STRETCH } from '../river'
import { accesses, articles, featuredPos, gear, members, outings, places, ME, type LatLng, type Outing } from '../data'
import { useDemo } from '../state'

const TECH: Record<string, string[]> = {
  'day-on-the-afterbay': ['Nymphing', 'Float'],
  'scud-city': ['Nymphing', 'Wade'],
  'duck-blind-dries': ['Dry fly', 'Float'],
  'float-to-13-mile': ['Nymphing', 'Float', 'Streamer'],
  'lind-nymphing': ['Nymphing', 'Wade'],
  'streamer-13-mile': ['Streamer', 'Float'],
}

const FILTERS = {
  'Fly fishing': ['Nymphing', 'Dry fly', 'Streamer', 'Float', 'Wade'],
  'Fish species': ['Brown trout', 'Rainbow trout'],
  'Guides & lodging': ['Guides & lodging', 'Food'],
  Gear: ['Gear used here'],
  'Access & permits': ['Public access'],
} as const
type Group = keyof typeof FILTERS

const GEAR_PINS: { id: string; gear: string; pos: LatLng }[] = [
  { id: 'gear-scuds', gear: 'scuds', pos: [45.34692, -107.87448] },
  { id: 'gear-rod', gear: 'rod', pos: [45.39671, -107.80461] },
]

const SEARCH_PLACES: { name: string; pos: LatLng; zoom: number }[] = [
  { name: 'Bighorn River, Fort Smith, MT', pos: [45.372, -107.85], zoom: 12 },
  ...accesses.map((a) => ({ name: a.name, pos: a.pos, zoom: 14 })),
  { name: 'Fort Smith, MT', pos: [45.3185, -107.928], zoom: 14 },
  { name: 'Afterbay Angler Lodge', pos: places[0].pos, zoom: 15 },
  { name: 'Fort Smith Fly Co.', pos: places[1].pos, zoom: 15 },
  { name: 'Yellowtail Dam', pos: [45.3064, -107.9586], zoom: 14 },
  { name: 'St. Xavier, MT', pos: [45.4592, -107.7429], zoom: 13 },
]

type Sel = { kind: 'outing'; id: string } | { kind: 'gear'; id: string } | { kind: 'article'; id: string } | { kind: 'lodging' } | { kind: 'mine' } | null

/** 2 · Explore the map — pins, filters, member/gear/article/lodging popups, card rail. */
export function ExplorePage() {
  const nav = useNavigate()
  const [params, setParams] = useSearchParams()
  const { member, openJoin, posted, draft } = useDemo()
  const [open, setOpen] = useState<Group | null>('Fly fishing')
  const [sel, setSelState] = useState<Record<string, string[]>>({
    'Fly fishing': ['Nymphing', 'Float'],
    'Fish species': ['Brown trout', 'Rainbow trout'],
    'Guides & lodging': ['Guides & lodging', 'Food'],
    Gear: ['Gear used here'],
    'Access & permits': ['Public access'],
  })
  const [query, setQuery] = useState('Bighorn River, Fort Smith, MT')
  const [suggest, setSuggest] = useState(false)
  const [fly, setFly] = useState<LatLng | undefined>()
  const [toast, setToast] = useState(params.get('posted') === '1')
  const [sheet, setSheet] = useState<'peek' | 'full'>('peek')
  const railRef = useRef<HTMLDivElement>(null)
  // Keep the river clear of the search bar and card rail, scaled to the viewport so small windows still zoom in.
  const [pad] = useState(() => {
    const narrow = window.innerWidth < 1100
    const h = window.innerHeight
    return {
      tl: (narrow ? [16, Math.min(150, h * 0.2)] : [40, Math.min(120, h * 0.14)]) as [number, number],
      br: (narrow ? [16, Math.min(340, h * 0.4)] : [80, Math.min(300, h * 0.32)]) as [number, number],
    }
  })

  const selection: Sel = useMemo(() => {
    const p = params.get('pin')
    if (!p) return null
    if (p === 'mine') return { kind: 'mine' }
    if (p === 'lodging') return { kind: 'lodging' }
    if (p.startsWith('gear-')) return { kind: 'gear', id: GEAR_PINS.find((g) => g.id === p)?.gear ?? 'scuds' }
    if (p.startsWith('article-')) return { kind: 'article', id: p.slice(8) }
    if (p === 'featured') return { kind: 'outing', id: outings[0].id }
    return { kind: 'outing', id: p }
  }, [params])

  const select = (id: string | null) => {
    const next = new URLSearchParams(params)
    if (id) next.set('pin', id)
    else next.delete('pin')
    next.delete('posted')
    setParams(next, { replace: true })
  }

  const toggle = (g: Group, v: string) => setSelState((s) => ({ ...s, [g]: s[g].includes(v) ? s[g].filter((x) => x !== v) : [...s[g], v] }))

  const visibleOutings = outings.filter((o) => {
    const t = sel['Fly fishing']
    const sp = sel['Fish species']
    const techOk = t.length === 0 || TECH[o.id].some((x) => t.includes(x))
    const s = o.species.toLowerCase()
    const spOk = sp.length === 0 || sp.some((x) => s.includes(x.split(' ')[0].toLowerCase()))
    return techOk && spOk
  })

  const showLodging = sel['Guides & lodging'].length > 0
  const showGear = sel.Gear.length > 0
  const showAccess = sel['Access & permits'].length > 0

  const myPos: LatLng = featuredPos
  const myOuting: Outing = {
    ...outings[0],
    id: 'mine',
    num: 1,
    title: draft.name,
    member: 'alex',
    species: 'Brown & Rainbow Trout',
    when: 'Just now',
    pos: myPos,
  }

  const pins: MapPin[] = [
    ...(showAccess ? accesses.map((a) => ({ id: `access-${a.name}`, type: 'access' as const, pos: a.pos, name: a.name, permanentLabel: true })) : []),
    ...(showLodging ? [{ id: 'lodging', type: 'lodging' as const, pos: places[0].pos, name: 'Guides & lodging · Fort Smith' }] : []),
    ...(showGear ? GEAR_PINS.map((g) => ({ id: g.id, type: 'gear' as const, pos: g.pos, name: gear.find((x) => x.id === g.gear)?.name })) : []),
    { id: 'article-godfather', type: 'article', pos: articles[0].pos!, name: 'F&S article' },
    ...(posted ? [{ id: 'mine', type: 'featured' as const, pos: myPos, name: draft.name }] : [{ id: 'featured', type: 'featured' as const, pos: featuredPos, name: 'Featured outing' }]),
    ...visibleOutings.map((o) => ({ id: o.id, type: 'number' as const, pos: o.pos, label: String(posted ? o.num + 1 : o.num), name: o.title })),
  ]

  const selectedPinId = params.get('pin')
  const replicate = (from?: string) => (member ? nav(`/create/1${from ? `?from=${from}` : ''}`) : openJoin(`/create/1${from ? `?from=${from}` : ''}`))
  const planOuting = () => (member ? nav('/create/1') : openJoin('/create/1'))

  const scrollRail = (dir: 1 | -1) => railRef.current?.scrollBy({ left: dir * 520, behavior: 'smooth' })

  const railOutings = posted ? [myOuting, ...visibleOutings.map((o) => ({ ...o, num: o.num + 1 }))] : visibleOutings
  const matches = SEARCH_PLACES.filter((p) => p.name.toLowerCase().includes(query.toLowerCase().trim()) || query.trim() === '')

  return (
    <main className="explore">
      <aside className="sidebar">
        <div className="sponsor">
          <span className="muted">Presented by</span>
          <strong>Bass Pro Shops</strong>
          <em>Making the best of your outing!</em>
        </div>
        {(Object.keys(FILTERS) as Group[]).map((g) => (
          <div key={g} className={`filter ${open === g ? 'is-open' : ''}`}>
            <button className="filter-row" onClick={() => setOpen(open === g ? null : g)} aria-expanded={open === g}>
              <Icon name={open === g ? 'chevron-down' : 'chevron-right'} size={16} strokeWidth={3} />
              {g}
            </button>
            {open === g && (
              <div className="chip-group">
                {FILTERS[g].map((v) => (
                  <Chip key={v} selected={sel[g].includes(v)} onClick={() => toggle(g, v)}>
                    {v}
                  </Chip>
                ))}
              </div>
            )}
          </div>
        ))}
        <div className="sidebar-featured">
          <FeaturedCarousel />
        </div>
      </aside>

      <section className="map-area">
        <BighornMap pins={pins} selectedId={selectedPinId === 'featured' ? 'featured' : selectedPinId} onSelect={(id) => (id.startsWith('access-') ? setFly(accesses.find((a) => `access-${a.name}` === id)?.pos) : select(id))} flyTo={fly} className="explore-map" bounds={DEMO_STRETCH} padTopLeft={pad.tl} padBottomRight={pad.br} />

        <div className="map-top">
          <form
            className="search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault()
              const m = matches[0]
              if (m) {
                setQuery(m.name)
                setFly(m.pos)
              }
              setSuggest(false)
            }}
          >
            <input value={query} onChange={(e) => setQuery(e.target.value)} onFocus={() => { setSuggest(true); setQuery('') }} onBlur={() => setTimeout(() => setSuggest(false), 150)} placeholder="Search places" aria-label="Search places" />
            <button type="submit" aria-label="Search">
              <Icon name="search" size={22} />
            </button>
            {suggest && matches.length > 0 && (
              <ul className="search-suggest">
                {matches.map((m) => (
                  <li key={m.name}>
                    <button type="button" onMouseDown={() => { setQuery(m.name); setFly(m.pos); setSuggest(false) }}>
                      <Icon name="map-pin" size={16} /> {m.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </form>
          <div className="mobile-chips">
            {(['Nymphing', 'Brown trout', 'Rainbow trout', 'Float', 'Wade'] as const).map((v) => {
              const g: Group = v.includes('trout') ? 'Fish species' : 'Fly fishing'
              return (
                <Chip key={v} selected={sel[g].includes(v)} onClick={() => toggle(g, v)}>
                  {v}
                </Chip>
              )
            })}
            <Chip selected={showLodging} onClick={() => toggle('Guides & lodging', 'Guides & lodging')}>Lodging</Chip>
            <Chip selected={showGear} onClick={() => toggle('Gear', 'Gear used here')}>Gear</Chip>
          </div>
          <Button variant="primary" size="L" icon="plus" className="plan-btn" onClick={planOuting}>
            Plan An Outing
          </Button>
        </div>

        <button className="fab" onClick={planOuting} aria-label="Plan an outing">
          <Icon name="plus" size={28} strokeWidth={3} />
        </button>

        {selection && (
          <Popup onClose={() => select(null)}>
            {selection.kind === 'outing' && <OutingPopup o={outings.find((o) => o.id === selection.id) ?? outings[0]} onUse={() => replicate(selection.id)} />}
            {selection.kind === 'mine' && <OutingPopup o={myOuting} mine onUse={() => replicate()} />}
            {selection.kind === 'gear' && <GearPopup id={selection.id} />}
            {selection.kind === 'article' && <ArticlePopup />}
            {selection.kind === 'lodging' && <LodgingPopup />}
          </Popup>
        )}

        <div className={`rail-wrap sheet-${sheet}`}>
          <button className="sheet-handle" onClick={() => setSheet(sheet === 'peek' ? 'full' : 'peek')} aria-label="Expand list" />
          <div className="sheet-head">
            <strong>35 big trout caught here recently</strong>
            <button onClick={() => setSheet(sheet === 'peek' ? 'full' : 'peek')}>{sheet === 'peek' ? 'List' : 'Map'}</button>
          </div>
          <button className="rail-arrow left" onClick={() => scrollRail(-1)} aria-label="Scroll left">
            <Icon name="chevron-left" size={22} />
          </button>
          <div className="rail" ref={railRef}>
            {railOutings.map((o) => (
              <OutingCard
                key={o.id}
                outing={o}
                onOpen={() => select(o.id === 'mine' ? 'mine' : o.id)}
                onReplicate={() => replicate(o.id === 'mine' ? undefined : o.id)}
                meta={o.id === 'mine' ? `Just now · ${ME.short}` : undefined}
                photosOverride={o.id === 'mine' ? [outings[0].photos[0].src, outings[3].photos[1].src] : undefined}
                avatarOverride={o.id === 'mine' ? ME.avatar : undefined}
              />
            ))}
            <AddCatchCard onClick={planOuting} />
            {gear.map((g, i) => (
              <GearCard key={g.id} g={g} num={i + 1} onOpen={() => select(GEAR_PINS.find((p) => p.gear === g.id)?.id ?? 'gear-scuds')} />
            ))}
          </div>
          <button className="rail-arrow right" onClick={() => scrollRail(1)} aria-label="Scroll right">
            <Icon name="chevron-right" size={22} />
          </button>
        </div>

        {toast && posted && (
          <Toast onClose={() => setToast(false)}>
            <span className="toast-pts">+150 pts</span>
            <div>
              <strong>{draft.name} is live on the map</strong>
              <span>{ME.followers} followers will get an email update · 1,390 pts total</span>
            </div>
          </Toast>
        )}
      </section>
    </main>
  )
}

function Popup({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="popup" role="dialog">
      <button className="popup-close" onClick={onClose} aria-label="Close">
        <Icon name="close" size={20} />
      </button>
      {children}
    </div>
  )
}

function OutingPopup({ o, onUse, mine }: { o: Outing; onUse: () => void; mine?: boolean }) {
  const m = mine ? ME : members[o.member]
  const [liked, setLiked] = useState(false)
  return (
    <div className="pop-outing">
      <span className="micro">Member outing · #{o.num}</span>
      <div className="pop-member">
        <Avatar src={m.avatar} size={44} />
        <div>
          <strong>{m.name}</strong>
          <span className="muted">
            {m.home.replace('Montana', 'MT')} · {m.outings} outings{m.badge ? ` · ${m.badge}` : ''}
          </span>
        </div>
      </div>
      <h2>{o.title}</h2>
      <p className="muted small">{mine ? 'Just now · Afterbay to 3 Mile float · 2 days · 50°F, flows 3,100 cfs' : o.summary}</p>
      <div className="pop-photos">
        {o.photos.slice(0, 3).map((p) => (
          <img key={p.src + p.caption} src={p.src} alt={p.caption} />
        ))}
      </div>
      <dl className="pop-facts">
        <div><dt>Caught:</dt><dd>{mine ? '14 fish, browns and rainbows (best 21″)' : o.caught}</dd></div>
        <div><dt>Flies:</dt><dd>{o.flies}</dd></div>
        <div><dt>Tip:</dt><dd>{mine ? 'Fish the pink scud under an indicator in the Afterbay riffles before the boats show up.' : o.tip}</dd></div>
      </dl>
      <div className="pop-actions">
        <Button variant="olive" icon="plus" onClick={onUse}>Use this Outing</Button>
        <Button variant="outline" to={mine ? '/profile' : `/outing/${o.id}`}>View outing</Button>
      </div>
      <div className="pop-social">
        <button onClick={() => setLiked(!liked)} className={liked ? 'is-on' : ''}>
          <Icon name="heart" size={18} /> {o.likes + (liked ? 1 : 0)} likes
        </button>
        <button>
          <Icon name="share" size={18} /> Share
        </button>
      </div>
    </div>
  )
}

function GearPopup({ id }: { id: string }) {
  const g = gear.find((x) => x.id === id) ?? gear[0]
  const other = gear.find((x) => x.id !== g.id)!
  return (
    <div className="pop-gear">
      <span className="micro">Gear used here · #{gear.indexOf(g) + 1}</span>
      <img src={g.photo} alt="" className="pop-gear-photo" />
      <h2>{g.name}</h2>
      <p className="muted">{g.long}</p>
      <p className="pop-price">
        <strong>{g.price}</strong> <span className="in-stock">In stock · ships in 2 days</span>
      </p>
      <Button variant="accent" href={g.url} className="btn-block">Shop at Bass Pro Shops</Button>
      <p className="fine">F&S may earn a commission when you buy through our links.</p>
      <div className="pop-also">
        <img src={other.photo} alt="" />
        <div>
          <strong>Also used: {other.name}</strong>
          <a href={other.url} target="_blank" rel="sponsored noopener noreferrer">{other.price} · Shop</a>
        </div>
      </div>
    </div>
  )
}

function ArticlePopup() {
  const a = articles[0]
  return (
    <div className="pop-article">
      <span className="micro">Related F&S article</span>
      <img src={a.photo} alt="" className="pop-gear-photo" />
      <h2>{a.title}</h2>
      <p className="muted small">{a.byline}</p>
      <p className="muted">{a.dek}</p>
      <Button variant="outline" to="/">Read article</Button>
      <h3>Gear mentioned</h3>
      <ul className="pop-mentioned">
        {a.gear!.map((id) => {
          const g = gear.find((x) => x.id === id)!
          return (
            <li key={id}>
              <img src={g.photo} alt="" />
              <div>
                <strong>{g.name}</strong>
                <span className="muted">{g.price}</span>
              </div>
              <a className="shop-link" href={g.url} target="_blank" rel="sponsored noopener noreferrer">
                Shop <Icon name="external" size={11} strokeWidth={3} />
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function LodgingPopup() {
  return (
    <div className="pop-lodging">
      <span className="micro">Guides & lodging · Fort Smith</span>
      {places.map((p) => (
        <ListingCard key={p.id} p={p} />
      ))}
    </div>
  )
}
