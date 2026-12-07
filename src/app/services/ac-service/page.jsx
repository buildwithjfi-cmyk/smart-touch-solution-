import { Wind, Gauge, Cpu, Droplets, Volume2, Power } from 'lucide-react';
import ServicePageLayout from '@/components/ServicePageLayout';

export const metadata = {
  alternates: { canonical: '/services/ac-service' },
  title: 'AC Servicing & Gas Leak Refill Bangalore | Split & Window AC Repair',
  description: 'High pressure jet wash AC cleaning and Freon gas leak repair in Bangalore. Daikin, LG, Voltas & Samsung AC service at your doorstep. Call +91 99162 07964.',
};

const problems = [
  {
    Icon: Wind,
    title: 'Weak cooling',
    symptom: 'AC runs but the room does not get cold, or the airflow is weak.',
    fix: 'Foam jet service of the indoor coil and outdoor unit, plus a filter and fan check.',
  },
  {
    Icon: Gauge,
    title: 'Gas leak and refill',
    symptom: 'Warm air from the indoor unit, or ice forming on the copper pipes.',
    fix: 'We pressure test to find the leak, braze the pipe, and refill R32 or R410A gas.',
  },
  {
    Icon: Cpu,
    title: 'Inverter PCB and error codes',
    symptom: 'Error code on the display, blinking lights, or the outdoor unit not starting.',
    fix: 'We diagnose the indoor and outdoor boards and sensors, and repair or replace the faulty part.',
  },
  {
    Icon: Droplets,
    title: 'Water dripping indoors',
    symptom: 'Water dripping from the indoor unit onto the wall or floor.',
    fix: 'We clear the drain pipe, clean the tray and fix the slope and insulation.',
  },
  {
    Icon: Volume2,
    title: 'Noise or bad smell',
    symptom: 'Rattling, buzzing or a musty smell when the AC is on.',
    fix: 'We clean the coil and blower, and check the fan motor and mountings.',
  },
  {
    Icon: Power,
    title: 'AC not turning on',
    symptom: 'No response to the remote, or the AC trips the power when it starts.',
    fix: 'We check the power supply, capacitor, compressor and wiring, and repair the fault.',
  },
];

const faqs = [
  {
    q: 'How often should I service my AC?',
    a: 'We recommend a foam jet service before summer and once more during the year if the AC is used daily. Regular service keeps cooling strong and lowers power use.',
  },
  {
    q: 'Do you repair split and window ACs?',
    a: 'Yes. We service and repair split ACs, window ACs and inverter ACs at your home.',
  },
  {
    q: 'How much does AC repair cost?',
    a: 'The inspection visit is a flat ₹199. After finding the fault, the technician gives you an estimate for the repair, and work starts only after you approve it.',
  },
  {
    q: 'Is the repair covered by a warranty?',
    a: 'Yes. Every repair we complete is covered by a 365-day warranty.',
  },
];

export default function ACServicePage() {
  return (
    <ServicePageLayout
      path="/services/ac-service"
      icon="ac"
      name="AC"
      eyebrow="Doorstep service"
      title="AC Service & Repair"
      intro="Our technician comes to your home for foam jet service, gas leak repair and refills, and inverter PCB repair for split and window ACs."
      types={['Split AC', 'Window AC', 'Inverter AC', 'Non-inverter AC']}
      brands={['Daikin', 'LG', 'Voltas', 'Samsung', 'Hitachi', 'Panasonic']}
      problems={problems}
      faqs={faqs}
      whatsappText="Hi Smart Touch Appliances, I need AC service"
    />
  );
}
