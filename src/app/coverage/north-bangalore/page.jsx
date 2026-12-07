import CoverageZonePage from '@/components/CoverageZonePage';

export const metadata = {
  alternates: { canonical: '/coverage/north-bangalore' },
  title: 'North Bangalore Appliance Repair | Hebbal, Yelahanka, Kalyan Nagar',
  description: 'Doorstep washing machine, fridge and AC repair in North Bangalore, including Hebbal, Yelahanka, Kalyan Nagar, RT Nagar and Thanisandra. ₹199 inspection. Call +91 99162 07964.',
};

export default function NorthBangalorePage() {
  return (
    <CoverageZonePage
      slug="north-bangalore"
      intro='Doorstep washing machine, fridge and AC repair across North Bangalore, from Hebbal, RT Nagar and Kalyan Nagar up to Yelahanka, Jakkur and Thanisandra. A technician comes to your home, finds the fault and gives you an estimate before any work.'
    />
  );
}
