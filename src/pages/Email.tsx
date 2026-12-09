import { Link } from 'react-router-dom'
import { BighornMap } from '../components/BighornMap'
import { Icon } from '../components/Icon'
import { Logo, SectionLabel } from '../components/ui'
import { articles, featuredPos, gear, img, members, ME } from '../data'
import { useDemo } from '../state'

function Shell({ children, footer }: { children: React.ReactNode; footer: React.ReactNode }) {
  return (
    <main className="email-page">
      <div className="email-meta muted small">
        <span>From: Field &amp; Stream &lt;outings@fieldandstream.example&gt;</span>
        <Link to="/map">← Back to the map</Link>
      </div>
      <div className="email">
        <header className="email-head">
          <Logo />
        </header>
        <div className="email-body">{children}</div>
        <footer className="email-foot">{footer}</footer>
      </div>
    </main>
  )
}

/** 1 · Arrive (members) — opt-in email update with activity, to-dos, gear and a premium article. */
export function MemberEmailPage() {
  const { draft } = useDemo()
  const activity = [
    { m: members.jess, text: <>Jess T. posted 6 photos to her <Link to="/outing/day-on-the-afterbay">Day on the Afterbay</Link> outing on the Bighorn River, MT</>, photos: [img('brown-in-net.jpg'), img('woman-rainbow.jpg')], to: '/outing/day-on-the-afterbay' },
    { m: members.sarah, text: <>Sarah K. started following you. <Link to="/outing/duck-blind-dries">Check out her outings</Link></> },
    { m: members.mike, text: <>Mike D. created an outing on the Bighorn titled <Link to="/outing/float-to-13-mile">Float to 13 Mile</Link></>, photos: [img('bighorn-valley.jpg'), img('lodge.jpg')], to: '/outing/float-to-13-mile' },
  ]
  return (
    <Shell footer={<><p>You’re getting this because you opted in to F&amp;S outing updates.</p><p><a href="#">Manage email preferences</a> · <a href="#">Unsubscribe</a></p></>}>
      <h1>Hi {ME.name.split(' ')[0]}, here’s what happened on the Bighorn this week</h1>
      <p className="email-lede">Fresh catches, a follower, and one outing that’s almost ready to share.</p>
      <SectionLabel lead="Recent" accent="activity" as="h3" />
      <ul className="activity">
        {activity.map((a, i) => (
          <li key={i}>
            <img src={a.m.avatar} alt="" className="activity-avatar" />
            <div>
              <p>{a.text}</p>
              {a.photos && (
                <div className="activity-photos">
                  {a.photos.map((p) => <img key={p} src={p} alt="" />)}
                  <Link to={a.to!} className="view-all">View all</Link>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
      <SectionLabel lead="Things" accent="to do" as="h3" />
      <div className="todo">
        <BighornMap className="todo-map" pins={[{ id: 'x', type: 'featured', pos: featuredPos }]} center={featuredPos} zoom={12} interactive={false} zoomControl={false} />
        <div>
          <strong>Finish your outing: {draft.name}</strong>
          <Link to="/create/3" className="add-photo-link"><span className="plus-dot"><Icon name="plus" size={12} strokeWidth={3} /></span> Add Photos</Link>
          <Link to="/create/7" className="caps-bar caps-bar-accent">Add permits</Link>
        </div>
      </div>
      <h4 className="email-h4">Gear members bought for Bighorn outings this month</h4>
      <div className="email-gear">
        {[gear[2], gear[0], gear[1]].map((g) => (
          <a key={g.id} href={g.url} target="_blank" rel="sponsored noopener noreferrer"><img src={g.photo} alt={g.name} /></a>
        ))}
      </div>
      <SectionLabel lead="New premium article about" accent="fishing Montana" as="h3" />
      <div className="email-article">
        <img src={articles[0].photo} alt="" />
        <div>
          <h4>{articles[0].title}</h4>
          <p>A life spent on one of the West’s great tailwaters, and what it teaches the rest of us.</p>
          <Link to="/">Read more →</Link>
        </div>
      </div>
    </Shell>
  )
}

/** 4 · Followers get an email update after an outing is posted. */
export function FollowersEmailPage() {
  const { draft } = useDemo()
  return (
    <Shell footer={<><p>You get this because you follow {ME.name} on Field &amp; Stream.</p><p><a href="#">Manage email updates</a> · <a href="#">Unsubscribe</a></p></>}>
      <span className="micro">Fishing Montana</span>
      <h1>Someone you follow just posted</h1>
      <div className="follow-card">
        <img src={img('brown-in-net.jpg')} alt="" className="follow-hero" />
        <div className="follow-body">
          <div className="pop-member">
            <img src={ME.avatar} alt="" className="activity-avatar" />
            <strong>{ME.name} fished the Bighorn</strong>
          </div>
          <p>“{draft.name}” · Afterbay → 3 Mile · 14 fish, biggest a 21″ brown.</p>
          <div className="note">
            <Icon name="tip" size={18} />
            <span><strong>{ME.name.split(' ')[0]}’s tip</strong> Fish the pink scud under an indicator in the Afterbay riffles before the boats show up.</span>
          </div>
          <Link to="/map?pin=mine" className="btn btn-accent btn-L btn-block">See it on the map</Link>
        </div>
      </div>
    </Shell>
  )
}
