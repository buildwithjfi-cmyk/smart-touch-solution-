import CoverageZonePage from '@/components/CoverageZonePage';

export const metadata = {
  alternates: { canonical: '/coverage/south-bangalore' },
  title: 'South Bangalore Appliance Repair | Koramangala, Jayanagar, HSR, E-City',
  description: 'Doorstep washing machine, fridge and AC repair in South Bangalore, including Koramangala, HSR Layout, JP Nagar, Jayanagar and Electronic City. ₹199 inspection. Call +91 99162 07964.',
};

export default function SouthBangalorePage() {
  return (
    <CoverageZonePage
      slug="south-bangalore"
      intro='Doorstep washing machine, fridge and AC repair across South Bangalore, from Koramangala, HSR Layout and BTM Layout to Jayanagar, JP Nagar, Banashankari and Electronic City. A technician comes to your home, finds the fault and gives you an estimate before any work.'
    />
  );
}
