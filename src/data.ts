// Site content and switches. Edit this file to change copy, links and release dates.

export const LINKS = {
  whatsapp: 'https://wa.me/6589953081?text=Hi%20Ewan%2C%20I%27d%20like%20to%20book%20a%20table%20at%20eightysix.',
  instagram: 'https://www.instagram.com/eightysix_dining/',
  // Where a released "Odd but works" episode links to. Change to the series account when it exists.
  series: 'https://www.instagram.com/eightysix_dining/',
  // Paste the Payhip / Lemon Squeezy links here. While empty, the book shows as coming soon.
  book: '',
  bookSample: '',
  email: 'reservations@eightysixdining.com',
}

// Portrait in the Story section. Leave empty to show the placeholder; set to e.g. '/site/ewan-new.webp' when the new photo is in public/site.
export const PORTRAIT = ''

export type Episode = { n: number; dessert: string; pairing: string; release: string }

// Release dates follow the Odd-but-works planner (first post Mon 11 Jan 2027).
// An episode shows "coming soon" until its date (Singapore time), then links to LINKS.series.
export const EPISODES: Episode[] = [
  { n: 1, dessert: 'Maple cream, lettuce crisp', pairing: 'Lettuce + maple', release: '2027-01-11' },
  { n: 2, dessert: 'Sticky date, miso caramel', pairing: 'Miso + caramel', release: '2027-01-12' },
  { n: 3, dessert: 'Wagyu fat truffle', pairing: 'Beef fat + chocolate', release: '2027-01-14' },
  { n: 4, dessert: 'Nori, miso, sour cherry', pairing: 'Seaweed + sour cherry', release: '2027-01-16' },
  { n: 5, dessert: 'Calamansi tart, basil gel', pairing: 'Basil + calamansi', release: '2027-01-18' },
  { n: 6, dessert: 'Soy panna cotta', pairing: 'Soy milk + seaweed', release: '2027-01-19' },
  { n: 7, dessert: 'Apple rose, pandan mochi', pairing: 'Pandan + apple', release: '2027-01-21' },
  { n: 8, dessert: 'Soursop sorbet', pairing: 'Soursop + its own pulp', release: '2027-01-23' },
  { n: 9, dessert: 'Cauliflower ice cream', pairing: 'Cauliflower + hazelnut', release: '2027-01-25' },
  { n: 10, dessert: 'Mango in cocoa butter', pairing: 'Mango + cocoa butter', release: '2027-01-26' },
  { n: 11, dessert: 'Torched marshmallow', pairing: 'Marshmallow + burnt vanilla', release: '2027-01-28' },
  { n: 12, dessert: 'Corn-husk ash meringue', pairing: 'Corn + corn-husk ash', release: '2027-01-30' },
  { n: 13, dessert: 'Lemongrass zabaglione', pairing: 'Lemongrass + capers', release: '2027-02-01' },
  { n: 14, dessert: 'Plum dome, kombucha foam', pairing: 'Plum + kombucha', release: '2027-02-02' },
  { n: 15, dessert: 'Mandarin-saffron sorbet', pairing: 'Mandarin + saffron', release: '2027-02-04' },
  { n: 16, dessert: 'Beetroot gummy bears', pairing: 'Beetroot + lemon', release: '2027-02-06' },
  { n: 17, dessert: 'Earl Grey baba', pairing: 'Earl Grey + date syrup', release: '2027-02-08' },
]

export function isReleased(ep: Episode, now = new Date()) {
  return now.getTime() >= new Date(ep.release + 'T00:00:00+08:00').getTime()
}

// Nav shows a window of three: the latest released episode and the next two.
export function navEpisodes(now = new Date()) {
  const last = EPISODES.reduce((i, e, k) => (isReleased(e, now) ? k : i), -1)
  const start = Math.max(0, Math.min(last, EPISODES.length - 3))
  return EPISODES.slice(start, start + 3)
}

// Menu V2, January to February 2027 (Notion canon, 12 Oct 2026).
export const MENU = [
  { k: 'Small bite', name: 'Beetroot gummy bears' },
  { k: 'I', name: 'Roasted cauliflower and turnip ice cream, hazelnut' },
  { k: 'II', name: 'Buñuelo, salted cheese cream' },
  { k: 'III', name: 'Compressed tomato, tomato-strawberry sorbet' },
  { k: 'IV', name: 'Maple cream, lettuce crisp, pickle powder' },
  { k: 'V', name: 'Popcorn mousse, sesame, yogurt-kombu' },
  { k: 'VI', name: 'Nori, miso buttercream, cherry' },
  { k: 'Petit fours', name: 'Wagyu fat fudge, date truffle' },
]

export const SEATINGS = [
  { k: 'I', name: 'First seating', time: '4:00 – 6:30 PM', img: '/site/p-prawn.webp' },
  { k: 'II', name: 'Second seating', time: '7:30 – 9:30 PM', img: '/site/p-kaya.webp' },
  { k: 'III', name: 'The whole table', time: 'Four guests, one booking', img: '/site/p-icekacang.webp' },
]
