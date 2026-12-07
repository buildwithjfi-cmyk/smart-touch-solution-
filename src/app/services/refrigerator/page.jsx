import { Thermometer, Zap, Snowflake, Droplets, DoorClosed, Cpu } from 'lucide-react';
import ServicePageLayout from '@/components/ServicePageLayout';

export const metadata = {
  alternates: { canonical: '/services/refrigerator' },
  title: 'Refrigerator & Fridge Repair Bangalore | Single & Double Door Service',
  description: 'Expert doorstep fridge repair in Bangalore. Cooling loss, gas refill, compressor replacement, thermostat fixes for LG, Samsung, Panasonic & Hitachi. Call +91 99162 07964.',
};

const problems = [
  {
    Icon: Thermometer,
    title: 'Not cooling',
    symptom: 'Fridge runs all the time but food is not cold, or only the freezer cools.',
    fix: 'We check for gas leaks, test the thermostat and fan, then repair the leak and refill gas if needed.',
  },
  {
    Icon: Zap,
    title: 'Compressor problems',
    symptom: 'Clicking sound, the compressor will not start, or the fridge trips the power.',
    fix: 'We test the compressor, relay and overload protector, and repair or replace them.',
  },
  {
    Icon: Snowflake,
    title: 'Ice build-up in freezer',
    symptom: 'Thick ice on the freezer walls, blocking cold air from reaching the lower section.',
    fix: 'We repair the defrost timer, heater and sensor so the fridge defrosts on its own.',
  },
  {
    Icon: Droplets,
    title: 'Water leaking inside',
    symptom: 'Water collecting under the vegetable tray or leaking onto the floor.',
    fix: 'We clear the blocked drain line and check the drain tray.',
  },
  {
    Icon: DoorClosed,
    title: 'Door not sealing',
    symptom: 'Door does not close tightly, or there is frost and sweating around the edges.',
    fix: 'We replace the worn magnetic door gasket.',
  },
  {
    Icon: Cpu,
    title: 'Inverter and PCB faults',
    symptom: 'Display shows an error, lights work but nothing cools, or the fridge keeps restarting.',
    fix: 'We diagnose the inverter board and sensors and repair or replace the faulty part.',
  },
];

const faqs = [
  {
    q: 'Which types of fridge do you repair?',
    a: 'We repair single door, double door, frost free, side-by-side and inverter refrigerators at your home.',
  },
  {
    q: 'Do you do fridge gas refilling?',
    a: 'Yes. If the fridge has lost gas, our technician finds and repairs the leak first, then refills the gas.',
  },
  {
    q: 'How much does fridge repair cost?',
    a: 'The inspection visit is a flat ₹199. After finding the fault, the technician gives you an estimate for the repair, and work starts only after you approve it.',
  },
  {
    q: 'Is the repair covered by a warranty?',
    a: 'Yes. Every repair we complete is covered by a 365-day warranty.',
  },
];

export default function RefrigeratorRepairPage() {
  return (
    <ServicePageLayout
      path="/services/refrigerator"
      icon="fridge"
      name="Fridge"
      eyebrow="Doorstep repair"
      title="Fridge Repair"
      intro="Our technician comes to your home and repairs single door, double door and side-by-side fridges, including gas refilling, with genuine spare parts."
      types={['Single door', 'Double door', 'Frost free', 'Side-by-side', 'Inverter']}
      brands={['LG', 'Samsung', 'Whirlpool', 'Panasonic', 'Hitachi', 'Bosch']}
      problems={problems}
      faqs={faqs}
      whatsappText="Hi Smart Touch Appliances, I need fridge repair"
    />
  );
}
