import { RotateCw, Droplets, Cpu, Volume2, DoorClosed, Sparkles } from 'lucide-react';
import ServicePageLayout from '@/components/ServicePageLayout';

export const metadata = {
  alternates: { canonical: '/services/washing-machine' },
  title: 'Washing Machine Repair Bangalore | Front Load & Top Load Service',
  description: 'Doorstep washing machine repair in Bangalore. Fix spin motor failure, water leaks, drum noise, and PCB faults for LG, Samsung, Bosch, IFB & Siemens. Call +91 99162 07964.',
};

const problems = [
  {
    Icon: RotateCw,
    title: 'Not spinning or draining',
    symptom: 'Drum will not spin, clothes stay soaked, or water stays in the tub after the cycle.',
    fix: 'We check the motor, belt, drain pump and filter, then clear or replace the faulty part.',
  },
  {
    Icon: Droplets,
    title: 'Water leaking',
    symptom: 'Water on the floor under the machine or around the door during a wash.',
    fix: 'We trace the leak to the door gasket, hoses or pump seal and replace what is damaged.',
  },
  {
    Icon: Cpu,
    title: 'Error codes or not powering on',
    symptom: 'Display shows an error code, buttons do not respond, or the machine is completely dead.',
    fix: 'We diagnose the PCB board, sensors and wiring, and repair or replace the faulty board.',
  },
  {
    Icon: Volume2,
    title: 'Loud noise and shaking',
    symptom: 'Thumping, grinding or rattling during spin, or the machine moves across the floor.',
    fix: 'We check drum bearings, shock absorbers and levelling, and replace worn parts.',
  },
  {
    Icon: DoorClosed,
    title: 'Door not locking or opening',
    symptom: 'Machine will not start because the door will not lock, or it stays locked after the wash.',
    fix: 'We repair or replace the door lock, latch and hinge.',
  },
  {
    Icon: Sparkles,
    title: 'Bad smell and drum cleaning',
    symptom: 'Musty smell, black residue on the gasket, or clothes not coming out clean.',
    fix: 'Deep drum descaling and cleaning to remove detergent build-up and odour.',
  },
];

const faqs = [
  {
    q: 'Do you repair front load and top load machines?',
    a: 'Yes. We repair fully automatic front load and top load machines, as well as semi-automatic machines, at your home.',
  },
  {
    q: 'Which washing machine brands do you repair?',
    a: 'We repair all major brands including LG, Samsung, Bosch, IFB, Siemens, Whirlpool and Panasonic.',
  },
  {
    q: 'How much does washing machine repair cost?',
    a: 'The inspection visit is a flat ₹199. After finding the fault, the technician gives you an estimate for the repair, and work starts only after you approve it.',
  },
  {
    q: 'Is the repair covered by a warranty?',
    a: 'Yes. Every repair we complete is covered by a 365-day warranty.',
  },
];

export default function WashingMachineRepairPage() {
  return (
    <ServicePageLayout
      path="/services/washing-machine"
      icon="washer"
      name="Washing Machine"
      eyebrow="Doorstep repair"
      title="Washing Machine Repair"
      intro="Our technician comes to your home and repairs front load, top load and semi-automatic washing machines on the spot, with genuine spare parts."
      types={['Front load', 'Top load', 'Semi-automatic', 'Washer dryer']}
      brands={['LG', 'Samsung', 'Bosch', 'IFB', 'Siemens', 'Panasonic']}
      problems={problems}
      faqs={faqs}
      whatsappText="Hi Smart Touch Appliances, I need washing machine repair"
    />
  );
}
