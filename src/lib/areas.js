// The areas we serve, in one place. The coverage pages and the area checker both read this,
// so the checker only says "yes" for localities that are really listed here.
// To add an area, add it to the right zone's `localities`.

export const zones = [
  {
    slug: 'east-bangalore',
    title: 'East Bangalore',
    href: '/coverage/east-bangalore',
    localities: ['Indiranagar', 'Whitefield', 'Marathahalli', 'Bellandur', 'Sarjapur Road', 'CV Raman Nagar', 'Varthur', 'Brookefield', 'Kadubeesanahalli', 'Hoodi', 'Domlur', 'HAL 2nd Stage'],
  },
  {
    slug: 'south-bangalore',
    title: 'South Bangalore',
    href: '/coverage/south-bangalore',
    localities: ['Koramangala', 'HSR Layout', 'JP Nagar', 'Jayanagar', 'BTM Layout', 'Banashankari', 'Basavanagudi', 'Electronic City', 'Bommanahalli', 'Bannerghatta Road', 'Arekere', 'Gottigere', 'Kumaraswamy Layout'],
  },
  {
    slug: 'north-bangalore',
    title: 'North Bangalore',
    href: '/coverage/north-bangalore',
    localities: ['Hebbal', 'Yelahanka', 'Kalyan Nagar', 'Kammanahalli', 'Hennur', 'Vidyaranyapura', 'RT Nagar', 'Thanisandra', 'Sahakar Nagar', 'Jakkur', 'Mathikere', 'Sanjay Nagar'],
  },
  {
    slug: 'west-bangalore',
    title: 'West & Central Bangalore',
    href: '/coverage/west-bangalore',
    localities: ['Malleshwaram', 'Rajajinagar', 'Vijayanagar', 'Basaveshwaranagar', 'Richmond Town', 'Frazer Town', 'MG Road', 'Ulsoor', 'Sadashivnagar', 'Yeshwanthpur', 'Chamarajpet', 'Gandhinagar'],
  },
];

export const popularAreas = ['Indiranagar', 'Koramangala', 'Whitefield', 'HSR Layout', 'Electronic City', 'JP Nagar'];

const normalise = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

// Finds the listed locality a visitor typed, e.g. "hsr" -> HSR Layout in South Bangalore.
// Returns null when nothing we list matches; never guess that an unknown place is covered.
export function findLocality(query) {
  const q = normalise(query);
  if (q.length < 2) return null;
  for (const zone of zones) {
    for (const name of zone.localities) {
      const n = normalise(name);
      // Typed text is the start of a locality ("hsr"), or contains a whole one ("HSR Layout sector 2").
      if (n.startsWith(q) || q.includes(n)) {
        return { name, zone };
      }
    }
  }
  return null;
}
