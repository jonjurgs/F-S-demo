import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { BighornMap } from '../components/BighornMap'
import { Icon } from '../components/Icon'
import { Button, Chip, ChipGroup, GearCard, ListingCard, OutingCard, Pill } from '../components/ui'
import { accesses, featuredPos, gear, img, members, outingById, outings, places, ME, type Catch, type LatLng } from '../data'
import { useDemo } from '../state'

const STEPS = ['Start outing', 'Log catch & species', 'Add photos', 'Add transportation', 'Add guides & lodging', 'Tag gear used', 'Add access & permits', 'Add tips', 'Post outing']
const TITLES = ['Start your outing', 'Log catch & species', 'Add photos', 'Add transportation', 'Add guides & lodging', 'Tag gear used', 'Add access & permits', 'Add tips', 'Review & post']

const PHOTOS = [
  { src: img('brown-in-net.jpg'), caption: 'First brown of the day' },
  { src: img('man-brown.jpg'), caption: '21″ at 3 Mile' },
  { src: img('drift-boat.jpg'), caption: 'Pushing off' },
  { src: img('bighorn-valley.jpg'), caption: 'Lunch view' },
  { src: img('angler-sunrise.jpg'), caption: 'Last cast' },
  { src: img('woman-rainbow.jpg'), caption: 'Jess with a rainbow' },
]

const START_CATCH: Catch[] = [
  { fish: 'Brown trout', length: '19″', fly: 'Pink scud #18', where: 'Afterbay riffle', time: '8:40 a.m.' },
  { fish: 'Rainbow trout', length: '16″', fly: 'Ray Charles #18', where: 'Below the island', time: '10:15 a.m.' },
  { fish: 'Brown trout', length: '21″', fly: 'Olive sculpin', where: '3 Mile bank', time: '4:50 p.m.' },
]

/** 4 · Create my outing — steps 1–9 with live "Preview on the map" card. */
export function CreateOutingPage() {
  const { step: s = '1' } = useParams()
  const [q] = useSearchParams()
  const step = Math.min(9, Math.max(1, parseInt(s, 10) || 1))
  const { member, draft, setDraft, post } = useDemo()
  const nav = useNavigate()
  const from = outingById(q.get('from') ?? '') ?? outingById('float-to-13-mile')!
  const fromMember = members[from.member]

  const [pin, setPin] = useState<LatLng>(featuredPos)
  const [catches, setCatches] = useState<Catch[]>(START_CATCH)
  const [photos, setPhotos] = useState(PHOTOS)
  const [selPlaces, setSelPlaces] = useState<string[]>(['lodge', 'flyco'])
  const [tagged, setTagged] = useState<string[]>(gear.map((g) => g.id))
  const [best, setBest] = useState('scuds')
  const [rating, setRating] = useState(5)
  const [saved, setSaved] = useState(false)

  if (!member) return <Navigate to="/map" replace />

  const go = (n: number) => nav(`/create/${n}${q.get('from') ? `?from=${q.get('from')}` : ''}`)
  const species = step >= 2 ? 'Brown & Rainbow Trout' : 'Species TBD'
  const previewPhotos: (string | null)[] = step >= 3 ? [photos[0]?.src ?? null, photos[1]?.src ?? null] : [null, null]

  return (
    <main className="create">
      <header className="create-head">
        <div className="container">
          <div className="create-title">
            <div>
              <span className="micro">Create my outing</span>
              <h1>{TITLES[step - 1]}</h1>
            </div>
            <button className="link-btn" onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 1600) }}>
              {saved ? 'Draft saved ✓' : 'Save draft'}
            </button>
          </div>
          <ol className="stepper">
            {STEPS.map((t, i) => {
              const n = i + 1
              const state = n < step ? 'done' : n === step ? 'current' : 'upcoming'
              return (
                <li key={t} className={`step is-${state}`}>
                  <Link to={`/create/${n}`}>
                    <span className="step-dot">{state === 'done' ? <Icon name="check" size={14} strokeWidth={3} /> : n}</span>
                    <span className="step-label">{t}</span>
                  </Link>
                </li>
              )
            })}
          </ol>
        </div>
      </header>

      <div className="create-body">
        <div className="container create-grid">
          <section className="create-card">
            {step === 1 && (
              <>
                <div className="note">
                  <Icon name="replicate" size={18} />
                  <span>
                    Started from {fromMember.short}’s “{from.title}”. We copied {from.member === 'mike' ? 'his' : 'her'} put-in, take-out, flies and lodge. Change anything.
                  </span>
                </div>
                <label className="field">
                  <span>Outing name</span>
                  <input value={draft.name} onChange={(e) => setDraft({ name: e.target.value })} />
                </label>
                <div className="field-row">
                  <label className="field">
                    <span>Where</span>
                    <input value={draft.where} onChange={(e) => setDraft({ where: e.target.value })} />
                  </label>
                  <label className="field">
                    <span>Dates</span>
                    <input value={draft.dates} onChange={(e) => setDraft({ dates: e.target.value })} />
                  </label>
                </div>
                <div className="field">
                  <span>Drop a pin on your spot</span>
                  <BighornMap
                    className="pin-map"
                    pins={[
                      ...accesses.slice(0, 3).map((a) => ({ id: a.name, type: 'access' as const, pos: a.pos, name: a.name, permanentLabel: true })),
                      { id: 'me', type: 'featured', pos: pin },
                    ]}
                    selectedId="me"
                    center={[45.33, -107.897]}
                    zoom={13}
                    onPick={setPin}
                  />
                  <small className="muted">Pinned: near Afterbay Access · {pin[0].toFixed(3)}, {pin[1].toFixed(3)} · tap the map to move it</small>
                </div>
                <div className="field">
                  <span>Who’s going?</span>
                  <div className="chip-group">
                    {['Solo', 'With friends', 'Guided trip', 'Family'].map((p) => (
                      <Chip key={p} selected={draft.party === p} onClick={() => setDraft({ party: p })}>{p}</Chip>
                    ))}
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="field">
                  <span>Species caught</span>
                  <ChipGroup options={['Brown trout', 'Rainbow trout', 'Mountain whitefish', 'Carp']} initial={['Brown trout', 'Rainbow trout']} />
                </div>
                <div className="table-wrap">
                  <table className="catch-table">
                    <thead>
                      <tr>
                        <th>Fish</th><th>Length</th><th>Fly</th><th>Where</th><th>Time</th><th />
                      </tr>
                    </thead>
                    <tbody>
                      {catches.map((c, i) => (
                        <tr key={i}>
                          {(['fish', 'length', 'fly', 'where', 'time'] as const).map((k) => (
                            <td key={k} data-label={k}>
                              <input value={c[k]} aria-label={k} onChange={(e) => setCatches((cs) => cs.map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x)))} />
                            </td>
                          ))}
                          <td>
                            <button className="icon-btn" aria-label="Remove fish" onClick={() => setCatches((cs) => cs.filter((_, j) => j !== i))}>
                              <Icon name="close" size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Button variant="outline" icon="plus" onClick={() => setCatches((cs) => [...cs, { fish: 'Brown trout', length: '', fly: '', where: '', time: '' }])}>
                  Add another fish
                </Button>
              </>
            )}

            {step === 3 && (
              <>
                <label className="dropzone">
                  <Icon name="upload" size={28} />
                  <strong>Drag photos here or browse</strong>
                  <span className="muted">JPG or HEIC, up to 20 photos. Location is read from the photo.</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="visually-hidden"
                    onChange={(e) => {
                      const files = Array.from(e.target.files ?? [])
                      setPhotos((p) => [...files.map((f) => ({ src: URL.createObjectURL(f), caption: f.name })), ...p])
                    }}
                  />
                </label>
                <div className="photo-picks">
                  {photos.map((p, i) => (
                    <figure key={p.src + i}>
                      {i === 0 && <span className="cover-tag">Cover</span>}
                      <img src={p.src} alt="" />
                      <figcaption>{p.caption}</figcaption>
                      <button className="icon-btn" aria-label="Remove photo" onClick={() => setPhotos((ps) => ps.filter((_, j) => j !== i))}>
                        <Icon name="close" size={14} />
                      </button>
                    </figure>
                  ))}
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div className="field">
                  <span>How did you get there?</span>
                  <ChipGroup options={['Flew in', 'Drove', 'Shuttle', 'Drift boat', 'Walk-in']} initial={['Flew in', 'Shuttle', 'Drift boat']} />
                </div>
                <div className="info-list">
                  {[
                    ['Fly into Billings (BIL)', '1 hr 40 min to Fort Smith via I-90 E and MT-313 S. Rental SUV from the airport.'],
                    ['Put in: Afterbay Access', 'Public FWP site, concrete ramp.'],
                    ['Take out: 3 Mile Access', 'Public FWP site, concrete ramp.'],
                    ['Car shuttle: Fort Smith Fly Co.', '$35 Afterbay → 3 Mile. Keys at the shop by 8 a.m.'],
                  ].map(([t, d]) => (
                    <div className="info-row editable" key={t}>
                      <span className="info-icon"><Icon name="car" size={20} /></span>
                      <div>
                        <h3 contentEditable suppressContentEditableWarning>{t}</h3>
                        <p className="muted" contentEditable suppressContentEditableWarning>{d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {step === 5 && (
              <>
                <h3 className="tab-h">Selected ({selPlaces.length})</h3>
                <div className="listing-list">
                  {places.filter((p) => selPlaces.includes(p.id)).map((p) => (
                    <ListingCard key={p.id} p={p} selected onToggle={() => setSelPlaces((s) => s.filter((x) => x !== p.id))} />
                  ))}
                </div>
                <h3 className="tab-h">Suggested nearby</h3>
                <div className="listing-list">
                  {places.filter((p) => !selPlaces.includes(p.id)).map((p) => (
                    <ListingCard key={p.id} p={p} onToggle={() => setSelPlaces((s) => [...s, p.id])} />
                  ))}
                </div>
              </>
            )}

            {step === 6 && (
              <>
                <h3 className="tab-h">Tagged ({tagged.length}) · members can shop these from your outing</h3>
                <div className="gear-grid">
                  {gear.map((g) => (
                    <div key={g.id} className={`gear-pick ${tagged.includes(g.id) ? 'is-on' : ''}`}>
                      <GearCard g={g} />
                      <button className="listing-toggle is-on" aria-pressed={tagged.includes(g.id)} onClick={() => setTagged((t) => (t.includes(g.id) ? t.filter((x) => x !== g.id) : [...t, g.id]))}>
                        <Icon name={tagged.includes(g.id) ? 'check' : 'plus'} size={16} strokeWidth={3} />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="field">
                  <span>What worked best?</span>
                  <div className="chip-group">
                    {gear.map((g) => (
                      <Chip key={g.id} selected={best === g.id} onClick={() => setBest(g.id)}>{g.name}</Chip>
                    ))}
                  </div>
                </div>
                <p className="fine">Shop links go to Bass Pro Shops. F&S may earn a commission.</p>
              </>
            )}

            {step === 7 && (
              <>
                <h3 className="tab-h">Permits & passes</h3>
                <div className="checks">
                  {[
                    ['Montana fishing license', 'Nonresident 2-day · $32 at fwp.mt.gov', true],
                    ['Aquatic Invasive Species prevention pass', 'Nonresident · $30, needed for the drift boat', true],
                    ['Crow Tribe permit', 'Not needed: stay below the high-water mark on the river', false],
                  ].map(([t, d, on]) => (
                    <label key={t as string} className="check-row">
                      <input type="checkbox" defaultChecked={on as boolean} />
                      <span>
                        <strong>{t}</strong>
                        <span className="muted">{d}</span>
                      </span>
                    </label>
                  ))}
                </div>
                <div className="field">
                  <span>Access sites used</span>
                  <ChipGroup options={accesses.map((a) => a.name)} initial={['Afterbay Access', '3 Mile Access']} />
                </div>
              </>
            )}

            {step === 8 && (
              <>
                <label className="field">
                  <span>Your tip for the next angler</span>
                  <textarea rows={4} defaultValue="Fish the pink scud under an indicator in the Afterbay riffles before the boats show up." />
                </label>
                <div className="field">
                  <span>Tip tags</span>
                  <ChipGroup options={['Flies', 'Timing', 'Wading', 'Rowing', 'Flows', 'Food']} initial={['Flies', 'Timing']} />
                </div>
                <div className="field">
                  <span>Rate this outing</span>
                  <div className="stars" role="radiogroup">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} role="radio" aria-checked={rating === n} className={n <= rating ? 'is-on' : ''} onClick={() => setRating(n)} aria-label={`${n} stars`}>
                        <Icon name="star" size={28} />
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {step === 9 && (
              <>
                <div className="review">
                  <img src={photos[0]?.src ?? img('brown-in-net.jpg')} alt="" />
                  <div className="review-body">
                    <h2>{draft.name}</h2>
                    <p className="muted">Bighorn River · Afterbay → 3 Mile · {draft.dates} · with Jess T.</p>
                    <div className="pills">
                      <Pill>{catches.length + 11} fish</Pill>
                      <Pill>21″ biggest</Pill>
                      <Pill>{photos.length} photos</Pill>
                      <Pill>{selPlaces.length} places</Pill>
                      <Pill>{tagged.length} gear tags</Pill>
                      <Pill>2 permits</Pill>
                      <Pill>1 tip</Pill>
                    </div>
                  </div>
                </div>
                <div className="field">
                  <span>Who can see it?</span>
                  <div className="chip-group">
                    {['Everyone', 'Followers', 'Only me'].map((v) => (
                      <Chip key={v} selected={draft.visibility === v} onClick={() => setDraft({ visibility: v })}>{v}</Chip>
                    ))}
                  </div>
                </div>
                <div className="note">
                  <Icon name="award" size={18} />
                  <span>You’ll earn +150 pts for posting, +10 for each photo. Your {ME.followers} followers get an email update.</span>
                </div>
              </>
            )}

            <div className="create-nav">
              {step === 1 ? <Button variant="outline" to="/map">Cancel</Button> : <Button variant="outline" onClick={() => go(step - 1)}>Back</Button>}
              {step < 9 ? (
                <Button variant="primary" onClick={() => go(step + 1)}>Next: {STEPS[step]}</Button>
              ) : (
                <Button
                  variant="accent"
                  size="L"
                  onClick={() => {
                    post()
                    nav('/map?posted=1&pin=mine')
                  }}
                >
                  Post outing
                </Button>
              )}
            </div>
          </section>

          <aside className="create-preview">
            <span className="caps muted">Preview on the map</span>
            <OutingCard
              outing={{ ...outings[0], title: draft.name, member: 'alex' }}
              showNumber={false}
              titleOverride={draft.name}
              speciesOverride={species}
              meta={`${draft.dates.split('–')[0]} · ${ME.short}`}
              avatarOverride={ME.avatar}
              photosOverride={previewPhotos}
            />
            <p className="muted small">Draft · only you can see this until you post.</p>
          </aside>
        </div>
      </div>
    </main>
  )
}
