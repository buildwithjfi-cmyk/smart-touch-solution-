import CoverageZonePage from '@/components/CoverageZonePage';

export const metadata = {
  alternates: { canonical: '/coverage/west-bangalore' },
  title: 'West & Central Bangalore Appliance Repair | Malleshwaram, Rajajinagar',
  description: 'Doorstep washing machine, fridge and AC repair in West and Central Bangalore, including Malleshwaram, Rajajinagar, Vijayanagar, Basaveshwaranagar and MG Road. ₹199 inspection. Call +91 99162 07964.',
};

export default function WestBangalorePage() {
  return (
    <CoverageZonePage
      slug="west-bangalore"
      intro='Doorstep washing machine, fridge and AC repair in West and Central Bangalore, from Malleshwaram, Rajajinagar and Vijayanagar to MG Road, Ulsoor, Richmond Town and Frazer Town. A technician comes to your home, finds the fault and gives you an estimate before any work.'
    />
  );
}
