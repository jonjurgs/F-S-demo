import { useNavigate } from 'react-router-dom'
import { AdSlot, CapsBar, FeaturedCarousel, GearCard, OutingCard, SectionLabel } from '../components/ui'
import { BighornMap, type MapPin } from '../components/BighornMap'
import { gear, img, outings } from '../data'
import { useDemo } from '../state'

const teaserPins: MapPin[] = outings.map((o) => ({ id: o.id, type: 'number', pos: o.pos, label: String(o.num) }))

/** 1 · Arrive — F&S article with the "Fishing Bighorn?" map teaser (entry for everyone). */
export function ArticlePage() {
  const nav = useNavigate()
  const { member, openJoin } = useDemo()
  const replicate = () => (member ? nav('/create/1') : openJoin('/create/1'))

  return (
    <main className="article">
      <div className="article-ad-top">
        <AdSlot size="leaderboard" />
      </div>
      <header className="article-head">
        <h1>The Godfather of Montana’s Bighorn River</h1>
        <p className="article-dek">How one guide’s life became intertwined with one of our greatest trout fisheries</p>
        <p className="article-byline">By John B. Snow | Published Apr 28, 2020</p>
        <span className="tag">Fishing</span>
      </header>
      <figure className="article-hero">
        <img src={img('hero-anglers-brown.jpg')} alt="Two anglers net a big brown trout in the Bighorn River" />
        <figcaption>A big Bighorn brown comes to hand below the Afterbay. Photo: placeholder</figcaption>
      </figure>

      <div className="article-body">
        <div className="article-col">
          <section className="teaser" aria-label="Fishing Bighorn map">
            <SectionLabel lead="Fishing" accent="Bighorn?" as="h2" className="teaser-label" />
            <p className="teaser-sub">35 big trout caught on the Bighorn recently</p>
            <button className="teaser-map" onClick={() => nav('/map')} aria-label="Open the Bighorn River map">
              <BighornMap pins={teaserPins} interactive={false} center={[45.372, -107.85]} zoom={11} zoomControl={false} />
            </button>
            <p className="teaser-note">See where they were caught and the tackle that was used.</p>
            <CapsBar to="/map">Explore now</CapsBar>
          </section>

          <div className="prose">
            <p>
              The Bighorn below Yellowtail Dam is a cold, clear tailwater that slides north through the Crow Reservation toward Hardin. Its first 13 miles, from the Afterbay to the Bighorn Access, hold some of the densest populations of wild brown and rainbow trout in the West.
            </p>
            <p>
              For half a century, a small community of guides, shop owners and lifers in Fort Smith has learned the river one riffle at a time. Their knowledge lives in drift boats and in late-night stories at the fly shop counter.
            </p>
          </div>

          <section className="recent">
            <SectionLabel lead="Recently" accent="caught here" />
            <div className="recent-cards">
              {outings.slice(0, 2).map((o) => (
                <OutingCard key={o.id} outing={o} showNumber={false} onOpen={() => nav(`/map?pin=${o.id}`)} onReplicate={replicate} />
              ))}
            </div>
          </section>

          <div className="prose">
            <p>That knowledge is now on the map. Members log where they fished, what fooled the fish, and where they slept and ate, so the next angler can plan the same float.</p>
          </div>
          <figure className="article-inline">
            <img src={img('drift-boat.jpg')} alt="Drift boat on the Bighorn" loading="lazy" />
            <figcaption>Drifting the Bighorn below Lind. Photo: placeholder</figcaption>
          </figure>
        </div>

        <aside className="article-rail">
          <AdSlot size="rectangle" />
          <section>
            <SectionLabel lead="The right" accent="gear" as="h3" />
            <div className="rail-gear">
              <GearCard g={gear[0]} />
              <GearCard g={gear[2]} />
            </div>
          </section>
          <AdSlot size="skyscraper" />
          <section>
            <SectionLabel lead="Must read" accent="Montana" as="h3" />
            <FeaturedCarousel startAt={1} />
          </section>
        </aside>
      </div>
    </main>
  )
}
