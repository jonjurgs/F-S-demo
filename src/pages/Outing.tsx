import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { BighornMap, type MapPin } from '../components/BighornMap'
import { Icon, type IconName } from '../components/Icon'
import { AdSlot, Avatar, Button, GearCard, ListingCard, Pill } from '../components/ui'
import { accesses, gear, img, members, outingById, places } from '../data'
import { useDemo } from '../state'

const TABS = ['Photos', 'Transportation', 'Guides & Lodging', 'Gear', 'Access & Permits'] as const
type Tab = (typeof TABS)[number]

function InfoRow({ icon, title, children }: { icon: IconName; title: string; children: React.ReactNode }) {
  return (
    <div className="info-row">
      <span className="info-icon">
        <Icon name={icon} size={20} />
      </span>
      <div>
        <h3>{title}</h3>
        <p className="muted">{children}</p>
      </div>
    </div>
  )
}

/** 3 · Member's outing — another member's trip page with 5 tabs. */
export function OutingPage() {
  const { id = '' } = useParams()
  const o = outingById(id)
  const [tab, setTab] = useState<Tab>('Photos')
  const [following, setFollowing] = useState(false)
  const { member, openJoin } = useDemo()
  const nav = useNavigate()
  if (!o) return <Navigate to="/map" replace />
  const m = members[o.member]
  const first = m.name.split(' ')[0]
  const use = () => (member ? nav(`/create/1?from=${o.id}`) : openJoin(`/create/1?from=${o.id}`))

  const routePins: MapPin[] = [
    { id: 'put', type: 'access', pos: accesses[0].pos, name: accesses[0].name, permanentLabel: true },
    { id: 'mid', type: 'access', pos: accesses[1].pos, name: accesses[1].name, permanentLabel: true },
    { id: 'lind', type: 'access', pos: accesses[2].pos, name: accesses[2].name },
    { id: 'take', type: 'access', pos: accesses[3].pos, name: accesses[3].name, permanentLabel: true },
    { id: 'o', type: 'featured', pos: o.pos, name: o.title },
  ]

  return (
    <main className="outing">
      <div className="cover" style={{ backgroundImage: `url(${img('bighorn-valley.jpg')})` }} />
      <div className="container outing-main">
        <header className="member-head">
          <Avatar src={m.avatar} size={120} verified />
          <div className="member-id">
            <h1>{m.name}</h1>
            <p className="muted">
              {m.home} · {m.badge ?? 'Member'} · {m.outings} outings · {m.followers + (following ? 1 : 0)} followers
            </p>
          </div>
          <Button variant="outline" icon={following ? 'check' : 'plus'} className={`follow ${following ? 'is-following' : ''}`} onClick={() => (member ? setFollowing(!following) : openJoin(`/outing/${o.id}`))}>
            {following ? 'Following' : 'Follow'}
          </Button>
        </header>

        <div className="title-row">
          <div>
            <h2 className="outing-title">{o.title}</h2>
            <div className="pills">
              {o.facts.map((f) => (
                <Pill key={f}>{f}</Pill>
              ))}
            </div>
          </div>
          <Button variant="olive" size="L" icon="plus" onClick={use} className="use-btn">
            Use this Outing
          </Button>
        </div>

        <div className="outing-grid">
          <aside className="outing-map">
            <BighornMap pins={routePins} bounds={accesses.map((a) => a.pos)} zoomControl={false} />
            <p className="muted small">{accesses[0].name} → {accesses[3].name}</p>
          </aside>

          <section className="outing-tabs">
            <div className="tabs" role="tablist">
              {TABS.map((t) => (
                <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'is-active' : ''} onClick={() => setTab(t)}>
                  {t}
                </button>
              ))}
            </div>

            <div className="tab-panel" role="tabpanel">
              {tab === 'Photos' && (
                <div className="photo-grid">
                  {(o.photos.length >= 6 ? o.photos : [...o.photos, ...outingById('float-to-13-mile')!.photos].slice(0, 6)).map((p, i) => (
                    <figure key={i}>
                      <img src={p.src} alt={p.caption} loading="lazy" />
                      <figcaption>{p.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
              {tab === 'Transportation' && (
                <div className="info-list">
                  <InfoRow icon="map-pin" title="Fly into Billings (BIL)">About 90 miles to Fort Smith, 1 hr 40 min via I-90 E and MT-313 S. {first} rented an SUV at the airport.</InfoRow>
                  <InfoRow icon="permit" title="Put in: Afterbay Access · Take out: Bighorn Access (13 Mile)">Both are public FWP access sites with concrete ramps.</InfoRow>
                  <InfoRow icon="car" title="Car shuttle: Fort Smith Fly Co.">$45 Afterbay → 13 Mile. Leave keys at the shop by 8 a.m.</InfoRow>
                  <InfoRow icon="calendar" title="Drift boat rental">$150/day from the lodge. Reserve early for June–September.</InfoRow>
                </div>
              )}
              {tab === 'Guides & Lodging' && (
                <div className="listing-list">
                  {places.map((p) => (
                    <ListingCard key={p.id} p={p} />
                  ))}
                </div>
              )}
              {tab === 'Gear' && (
                <>
                  <h3 className="tab-h">What {first} used on this float</h3>
                  <div className="gear-grid">
                    {gear.map((g) => (
                      <GearCard key={g.id} g={g} />
                    ))}
                  </div>
                  <p className="fine">F&S may earn a commission when you buy through these links.</p>
                </>
              )}
              {tab === 'Access & Permits' && (
                <div className="info-list">
                  <InfoRow icon="permit" title="Montana fishing license">Nonresident 2-day or season license, plus the Conservation license and AIS Prevention Pass. Buy online from Montana FWP before you go.</InfoRow>
                  <InfoRow icon="map-pin" title="Public access">Afterbay, 3 Mile, Lind and Bighorn (13 Mile) are public access sites. The river flows through the Crow Reservation: stay below the high-water mark and off tribal land.</InfoRow>
                  <InfoRow icon="article" title="Regulations">Check current FWP rules for the Bighorn below Afterbay Dam. Most members practice catch and release.</InfoRow>
                  <InfoRow icon="tip" title={`${first}’s tip`}>{o.tip}</InfoRow>
                </div>
              )}
            </div>
          </section>

          <aside className="outing-ad">
            <AdSlot size="skyscraper" />
          </aside>
        </div>
      </div>
    </main>
  )
}
