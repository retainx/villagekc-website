// One entry per service-area page (/service-areas/<slug>).
// `licensed`: the city is covered by the owner's Johnson County license list; pages for the
// others don't claim a license there.
// `content` is null until the owner supplies local copy; the page shows a generic draft meanwhile.
// It's HTML, or a list of HTML blocks and photos ({ image: file in src/assets/areas/, alt }).
// TODO(owner): local content per city (neighborhoods, typical home age, common issues, ZIP codes).

export const areas = [
  { slug: 'overland-park-ks', city: 'Overland Park', state: 'KS', licensed: true, content: null },
  { slug: 'olathe-ks', city: 'Olathe', state: 'KS', licensed: false, content: null },
  { slug: 'leawood-ks', city: 'Leawood', state: 'KS', licensed: true, content: null },
  {
    slug: 'prairie-village-ks', city: 'Prairie Village', state: 'KS', licensed: true,
    content: [`
      <h2>Your local Prairie Village electrician</h2>
      <p>At Village Electric, Prairie Village is more than just another service area; it's our community! We've lived and worked here for years and appreciate the character, history, and wide variety of homes that make Prairie Village such a unique place to live.</p>
      <p>In fact, we've replaced an outdated electrical panel in a home built in the 1950s while completing electrical work on a newly constructed home right next door near the Shops of Prairie Village. Years ago, we also had the opportunity to install lighting and additional electrical circuits at the former Blue Moose Bar &amp; Grill, now Penny's at the Shops.</p>
    `,
    { image: 'prairie-village-clock-tower.jpg', alt: 'The clock tower in Prairie Village, KS' },
    `
      <h2>Experience with Prairie Village's older homes</h2>
      <p>Having worked throughout Prairie Village, we're familiar with the electrical challenges that come with older homes. In the Somerset Manor and Calvin Crest neighborhoods, we encountered several homes that had experienced small electrical fires at receptacles due to aluminum branch-circuit wiring. We discovered that many homes built during this era had similar wiring concerns. We've helped homeowners address these hazards through wiring replacement and appropriate remediation.</p>
      <p>From aging breaker panels and outdated wiring to modern electrical installations, we understand the unique electrical needs of Prairie Village homes.</p>
      <h2>Proud to be part of the community</h2>
      <p>Outside of work, our family enjoys everything Prairie Village has to offer. Our kids love sledding down the hill at Meadowbrook Park in the winter and riding the zipline at the playground when the weather warms up, and every summer we look forward to VillageFest.</p>
      <p>We've spent many years living, working, and raising our family in this community. We take pride in helping our neighbors maintain safe, reliable electrical systems and hope you'll consider Village Electric the next time you need a local Prairie Village electrician.</p>
    `,
    { image: 'prairie-village-sunflower.jpg', alt: 'Meadowbrook Park flower sculpture in Prairie Village, KS' },
    ],
  },
  { slug: 'lenexa-ks', city: 'Lenexa', state: 'KS', licensed: true, content: null },
  { slug: 'shawnee-ks', city: 'Shawnee', state: 'KS', licensed: true, content: null },
  { slug: 'mission-ks', city: 'Mission', state: 'KS', licensed: true, content: null },
  { slug: 'roeland-park-ks', city: 'Roeland Park', state: 'KS', licensed: true, content: null },
  { slug: 'kansas-city-ks', city: 'Kansas City', state: 'KS', licensed: false, content: null },
  { slug: 'kansas-city-mo', city: 'Kansas City', state: 'MO', licensed: false, content: null },
];

export const placeName = (a) => `${a.city}, ${a.state}`;

// "Overland Park, Olathe, ... and Kansas City, MO" for meta descriptions.
export const areaListText = (() => {
  const names = areas.map((a) => (a.city === 'Kansas City' ? placeName(a) : a.city));
  return `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
})();
