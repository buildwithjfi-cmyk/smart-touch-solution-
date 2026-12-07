import CoverageZonePage from '@/components/CoverageZonePage';

export const metadata = {
  alternates: { canonical: '/coverage/east-bangalore' },
  title: 'East Bangalore Appliance Repair | Indiranagar, Whitefield, Marathahalli',
  description: 'Doorstep washing machine, fridge and AC repair in East Bangalore, including Indiranagar, Whitefield, Marathahalli, Bellandur and Sarjapur Road. ₹199 inspection. Call +91 99162 07964.',
};

export default function EastBangalorePage() {
  return (
    <CoverageZonePage
      slug="east-bangalore"
      intro='Doorstep washing machine, fridge and AC repair from Indiranagar and Domlur out to Whitefield, Marathahalli, Bellandur and Sarjapur Road. A technician comes to your home or apartment, finds the fault and gives you an estimate before any work.'
    />
  );
}
