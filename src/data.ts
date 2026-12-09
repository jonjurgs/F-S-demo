// Demo data for the Bighorn River fishing map. All members, outings and businesses
// are fictional; places (accesses, towns, roads) and coordinates are real.

export const img = (name: string) => `${import.meta.env.BASE_URL}img/${name}`

export type LatLng = [number, number]

export const BIGHORN_CENTER: LatLng = [45.372, -107.85]

export type Member = {
  id: string
  name: string
  short: string
  home: string
  avatar: string
  outings: number
  followers: number
  badge?: string
}

export const members: Record<string, Member> = {
  alex: { id: 'alex', name: 'Alex Robinson', short: 'Alex R.', home: 'Billings, Montana', avatar: img('man-brown.jpg'), outings: 12, followers: 312, badge: 'Top contributor' },
  jess: { id: 'jess', name: 'Jess Tran', short: 'Jess T.', home: 'Billings, MT', avatar: img('woman-rainbow.jpg'), outings: 38, followers: 204, badge: 'Top contributor' },
  mike: { id: 'mike', name: 'Mike Delgado', short: 'Mike D.', home: 'Billings, Montana', avatar: img('man-brown.jpg'), outings: 51, followers: 312, badge: 'Top contributor' },
  sarah: { id: 'sarah', name: 'Sarah Kline', short: 'Sarah K.', home: 'Sheridan, WY', avatar: img('angler-sunrise.jpg'), outings: 17, followers: 88 },
}

export type Gear = {
  id: string
  name: string
  blurb: string
  long: string
  price: string
  photo: string
  url: string
  taggedBy: number
}

const bassPro = (q: string) => `https://www.basspro.com/shop/en/search?q=${encodeURIComponent(q)}`

export const gear: Gear[] = [
  { id: 'scuds', name: 'Bighorn Scud Pack (12)', blurb: 'Pink & orange scuds, #16–18. The #1 Bighorn fly.', long: 'Pink and orange scuds, sizes 16–18. Tagged by 14 members on this stretch this month.', price: '$18.99', photo: img('nymphs.jpg'), url: bassPro('scud fly assortment'), taggedBy: 14 },
  { id: 'rod', name: 'Tailwater 9′ 5-wt Rod & Reel', blurb: 'Fast-action 4-piece with sealed-drag reel.', long: 'Fast-action 4-piece rod with a sealed-drag reel, lined and ready for nymph rigs.', price: '$449.00', photo: img('rod-reel.jpg'), url: bassPro('fly rod reel combo 5 weight'), taggedBy: 9 },
  { id: 'waders', name: 'Breathable Stockingfoot Waders', blurb: '4-layer shell for 48°F water.', long: '4-layer breathable shell, built for 48°F tailwater all season.', price: '$299.00', photo: img('waders.jpg'), url: bassPro('breathable stockingfoot waders'), taggedBy: 11 },
]

export type Place = {
  id: string
  kind: 'Lodging' | 'Guide service' | 'Food'
  name: string
  blurb: string
  meta: string
  photo: string
  pos: LatLng
}

export const places: Place[] = [
  { id: 'lodge', kind: 'Lodging', name: 'Afterbay Angler Lodge', blurb: 'Riverside cabins 2 min from the Afterbay ramp. Float packages and shuttles.', meta: '★ 4.8 · $$$ · Jess stayed 2 nights', photo: img('lodge.jpg'), pos: [45.3196, -107.9255] },
  { id: 'flyco', kind: 'Guide service', name: 'Fort Smith Fly Co.', blurb: 'Full-day float for 2 anglers, lunch included. 9 guides on staff.', meta: '$650/day · Booked by 6 members', photo: img('drift-boat.jpg'), pos: [45.3184, -107.9301] },
  { id: 'cafe', kind: 'Food', name: 'Riverside Café & Store', blurb: 'Breakfast burritos at 6 a.m., sack lunches, ice and flies.', meta: '★ 4.6 · $ · Open 6 a.m.–8 p.m.', photo: img('diner.jpg'), pos: [45.3172, -107.9278] },
]

export const accesses: { name: string; pos: LatLng }[] = [
  { name: 'Afterbay Access', pos: [45.3169, -107.9208] },
  { name: '3 Mile Access', pos: [45.3441, -107.8776] },
  { name: 'Lind Access', pos: [45.3541, -107.837] },
  { name: 'Bighorn Access (13 Mile)', pos: [45.4285, -107.7734] },
]

export type Article = {
  id: string
  title: string
  dek: string
  byline: string
  photo: string
  pos?: LatLng
  gear?: string[]
}

export const articles: Article[] = [
  { id: 'godfather', title: 'The Godfather of Montana’s Bighorn River', dek: 'How Phil Gonzalez’s life became intertwined with one of our greatest trout fisheries.', byline: 'By John B. Snow · 8 min read', photo: img('hero-anglers-brown.jpg'), pos: [45.36122, -107.8322], gear: ['scuds', 'waders'] },
  { id: 'float-season', title: 'Float season on the Bighorn: a first-timer’s guide', dek: 'Put-ins, shuttles and the flies that work from the Afterbay to 13 Mile.', byline: 'By F&S Staff · 6 min read', photo: img('bighorn-valley.jpg') },
  { id: 'scuds', title: 'Why the scud is still king below Yellowtail Dam', dek: 'A tailwater bug that fools Bighorn browns all year.', byline: 'By Joe Cermele · 5 min read', photo: img('brown-in-net.jpg') },
  { id: 'drift', title: 'Rowing a drift boat for the first time', dek: 'What every new oarsman should know before the Afterbay ramp.', byline: 'By F&S Staff · 4 min read', photo: img('drift-boat.jpg') },
]

export type Catch = { fish: string; length: string; fly: string; where: string; time: string }

export type Outing = {
  id: string
  num: number
  title: string
  member: string
  species: string
  when: string
  dates: string
  route: string
  summary: string
  caught: string
  flies: string
  tip: string
  likes: number
  photos: { src: string; caption: string }[]
  pos: LatLng
  facts: string[]
}

const mikePhotos = [
  { src: img('drift-boat.jpg'), caption: 'Pushing off at the Afterbay, 7:10 a.m.' },
  { src: img('man-brown.jpg'), caption: '21″ brown below the island' },
  { src: img('brown-in-net.jpg'), caption: 'Scud eater, mile 2' },
  { src: img('bighorn-valley.jpg'), caption: 'Lunch stop above Lind' },
  { src: img('hero-anglers-brown.jpg'), caption: 'Double at the Duck Blind' },
  { src: img('angler-sunrise.jpg'), caption: 'Last light near 13 Mile' },
]

export const outings: Outing[] = [
  {
    id: 'day-on-the-afterbay', num: 1, title: 'Day on the Afterbay', member: 'jess', species: 'Brown Trout', when: 'Today', dates: 'Today', route: 'Afterbay to 3 Mile float',
    summary: 'Today · Afterbay to 3 Mile float · 6 hrs · 52°F, flows 3,100 cfs',
    caught: '9 brown trout (best 19″), 3 rainbows', flies: 'Pink scud #18, Ray Charles #18, Pheasant Tail #16',
    tip: 'Fish the seam below the island at 3 Mile. 9 ft of 5X under a small indicator.', likes: 124,
    photos: [{ src: img('brown-in-net.jpg'), caption: '19″ brown in the net' }, { src: img('woman-rainbow.jpg'), caption: 'Rainbow at the island' }, { src: img('drift-boat.jpg'), caption: 'Off the Afterbay ramp' }],
    pos: [45.32142, -107.90248], facts: ['Today', 'Bighorn River, MT', 'Brown trout', 'Float · 3 mi', '12 fish landed'],
  },
  {
    id: 'scud-city', num: 2, title: 'Scud city below the dam', member: 'mike', species: 'Rainbow Trout', when: 'Saturday', dates: 'Sat, Dec 5', route: 'Afterbay wade',
    summary: 'Saturday · Afterbay wade · 4 hrs · 47°F, flows 3,050 cfs',
    caught: '6 rainbows (best 18″), 2 browns', flies: 'Orange scud #16, Sow bug #18',
    tip: 'Wade the riffle right below the Afterbay ramp before the boats launch.', likes: 87,
    photos: [{ src: img('man-brown.jpg'), caption: 'Fat Afterbay fish' }, { src: img('drift-boat.jpg'), caption: 'Boats stacking up at 9' }],
    pos: [45.33252, -107.90409], facts: ['Sat, Dec 5', 'Bighorn River, MT', 'Rainbow trout', 'Wade', '8 fish landed'],
  },
  {
    id: 'duck-blind-dries', num: 3, title: 'Duck Blind dries', member: 'sarah', species: 'Brown Trout', when: '2 weeks ago', dates: 'Nov 22', route: '3 Mile to Bighorn Access',
    summary: '2 weeks ago · 3 Mile to Bighorn Access · 7 hrs · 55°F, flows 3,200 cfs',
    caught: '11 browns on dries (best 20″)', flies: 'BWO parachute #20, Trico spinner #22',
    tip: 'Afternoon BWO hatch at the Duck Blind. Long leaders, 6X.', likes: 66,
    photos: [{ src: img('bighorn-valley.jpg'), caption: 'Duck Blind run' }, { src: img('hero-anglers-brown.jpg'), caption: 'Netting a 20″ brown' }],
    pos: [45.35218, -107.86054], facts: ['Nov 22', 'Bighorn River, MT', 'Brown trout', 'Float · 10 mi', '11 fish landed'],
  },
  {
    id: 'float-to-13-mile', num: 4, title: 'Float to 13 Mile', member: 'mike', species: 'Brown & rainbow trout', when: 'Oct 4–5', dates: 'Oct 4–5, 2026', route: 'Afterbay Access → Bighorn Access (13 Mile)',
    summary: 'Oct 4–5 · Afterbay to 13 Mile · 2 days · 50°F, flows 3,400 cfs',
    caught: '22 fish, browns and rainbows (best 21″)', flies: 'Pink scud #18, Ray Charles #18, Olive sculpin',
    tip: 'Watch flows on the USGS gauge at St. Xavier. Over 8,000 cfs, the fish stack on the banks.', likes: 211,
    photos: mikePhotos,
    pos: [45.38429, -107.8102], facts: ['Oct 4–5, 2026', 'Bighorn River, MT', 'Brown & rainbow trout', 'Float · 13 mi', '22 fish landed'],
  },
  {
    id: 'lind-nymphing', num: 5, title: 'Lind riffle nymphing', member: 'jess', species: 'Rainbow Trout', when: 'Last week', dates: 'Dec 1', route: 'Lind Access wade',
    summary: 'Last week · Lind Access wade · 5 hrs · 44°F, flows 3,000 cfs',
    caught: '7 rainbows (best 17″)', flies: 'Sow bug #18, Zebra midge #20',
    tip: 'Small midges in the slow water on the inside bend after noon.', likes: 41,
    photos: [{ src: img('woman-rainbow.jpg'), caption: 'Lind rainbow' }, { src: img('angler-sunrise.jpg'), caption: 'Evening at Lind' }],
    pos: [45.4082, -107.80232], facts: ['Dec 1', 'Bighorn River, MT', 'Rainbow trout', 'Wade', '7 fish landed'],
  },
  {
    id: 'streamer-13-mile', num: 6, title: '13 Mile streamer day', member: 'sarah', species: 'Brown Trout', when: 'Nov 14', dates: 'Nov 14', route: 'Lind to 13 Mile',
    summary: 'Nov 14 · Lind to 13 Mile · 5 hrs · 41°F, flows 3,100 cfs',
    caught: '5 browns (best 23″)', flies: 'Olive sculpin, Sparkle minnow',
    tip: 'Bang the banks with a sinking tip on cloudy days.', likes: 58,
    photos: [{ src: img('angler-sunrise.jpg'), caption: 'Swinging at dusk' }, { src: img('hero-anglers-brown.jpg'), caption: '23″ brown' }],
    pos: [45.41835, -107.78783], facts: ['Nov 14', 'Bighorn River, MT', 'Brown trout', 'Float · 6 mi', '5 fish landed'],
  },
]

export const outingById = (id: string) => outings.find((o) => o.id === id)

// A featured spot (star pin) near the Afterbay.
export const featuredPos: LatLng = [45.31787, -107.91592]

export const ME = members.alex
export const ME_POINTS = 1240
