import { Link, useNavigate } from 'react-router-dom'
import { BighornMap } from '../components/BighornMap'
import { Icon } from '../components/Icon'
import { Avatar, Button, CapsBar, SectionLabel } from '../components/ui'
import { featuredPos, gear, img, members, outings, ME, type LatLng } from '../data'
import { useDemo } from '../state'

function MiniMap({ pos }: { pos: LatLng }) {
  return <BighornMap className="mini-map" pins={[{ id: 'x', type: 'featured', pos }]} center={pos} zoom={12} interactive={false} zoomControl={false} />
}

/** 1 · Arrive (members) — My profile → My Fishing Outings. */
export function ProfilePage() {
  const { points, posted, draft } = useDemo()
  const nav = useNavigate()
  return (
    <main className="profile">
      <div className="cover cover-tall" style={{ backgroundImage: `url(${img('angler-sunrise.jpg')})` }} />
      <div className="container profile-grid">
        <section>
          <header className="member-head">
            <Avatar src={ME.avatar} size={96} verified />
            <div className="member-id">
              <h1>{ME.name}</h1>
              <p>{ME.home}</p>
              <p className="small">
                <Icon name="award" size={14} /> Top contributor · {points.toLocaleString()} pts · 3 badges
              </p>
            </div>
          </header>
          <div className="profile-outings-head">
            <SectionLabel lead="My" accent="fishing outings" />
            <Button variant="primary" icon="plus" to="/create/1">Create New Outing</Button>
          </div>
          <div className="profile-outings">
            <article className="profile-card">
              <h3>{draft.name}</h3>
              <span className="species"><Icon name="fish" size={14} /> Brown Trout</span>
              <span className="card-meta">{posted ? 'Posted today' : 'Draft'} · Bighorn River</span>
              <Link to={posted ? '/map?pin=mine' : '/create/1'}><MiniMap pos={featuredPos} /></Link>
              {posted ? (
                <>
                  <div className="profile-photos">
                    <img src={img('brown-in-net.jpg')} alt="" />
                    <img src={img('man-brown.jpg')} alt="" />
                  </div>
                  <p className="card-meta ok">Live on the map · +150 pts</p>
                </>
              ) : (
                <>
                  <button className="add-photo" onClick={() => nav('/create/3')}>
                    <span className="plus-dot"><Icon name="plus" size={12} strokeWidth={3} /></span> Add Photo
                  </button>
                  <CapsBar to="/create/7">Add permits</CapsBar>
                  <p className="card-meta warn">Draft · 4 of 9 steps done</p>
                </>
              )}
            </article>
            {[
              { t: 'Bighorn Limit!', s: 'Brown Trout', d: 'Oct 18, 2026', pos: outings[2].pos, ph: [img('brown-in-net.jpg'), img('man-brown.jpg')] },
              { t: 'The Small and Big', s: 'Rainbow Trout', d: 'September', pos: outings[4].pos, ph: [img('woman-rainbow.jpg'), img('drift-boat.jpg')] },
            ].map((c) => (
              <article className="profile-card" key={c.t}>
                <h3>{c.t}</h3>
                <span className="species"><Icon name="fish" size={14} /> {c.s}</span>
                <span className="card-meta">{c.d}</span>
                <MiniMap pos={c.pos} />
                <div className="profile-photos">
                  {c.ph.map((p) => <img key={p} src={p} alt="" />)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="profile-rail">
          <SectionLabel lead="My" accent="followers" as="h3" />
          <div className="followers">
            {[members.jess, members.sarah, members.mike, { avatar: img('drift-boat.jpg') }].map((m, i) => (
              <img key={i} src={m.avatar} alt="" />
            ))}
          </div>
          <p className="muted small">Jess T., Sarah K. and 46 others</p>
          <SectionLabel lead="Upcoming" accent="events" as="h3" />
          <ul className="events">
            <li><a href="#" onClick={(e) => e.preventDefault()}>Live Q&A tonight with Bighorn guide Tanner Wells</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Bass Pro Shops is launching a new float tube and needs product testers!</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Bighorn River clean-up day · Sat, Nov 7, Afterbay ramp</a></li>
          </ul>
          <SectionLabel lead="My" accent="gear" as="h3" />
          <div className="my-gear">
            {[gear[1], gear[2], gear[0]].map((g) => (
              <a key={g.id} href={g.url} target="_blank" rel="sponsored noopener noreferrer" title={g.name}>
                <img src={g.photo} alt={g.name} />
              </a>
            ))}
          </div>
        </aside>
      </div>
    </main>
  )
}
