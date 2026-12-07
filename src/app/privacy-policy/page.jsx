import Link from 'next/link';

// Keep this page true to what the site actually does. If you add a form that posts to a
// server, a new analytics or ads tool, or an email address, update the matching section.

export const metadata = {
  alternates: { canonical: '/privacy-policy' },
  title: 'Privacy Policy | Smart Touch Appliances',
  description: 'How Smart Touch Appliances collects, uses and protects your information when you visit our website, call us or book a doorstep appliance repair in Bangalore.',
};

const UPDATED = '7 December 2026';
const PHONE = '+919916207964';
const PHONE_LABEL = '+91 99162 07964';
const EMAIL = 'smarttouchappliance@gmail.com';

const sections = [
  {
    title: 'Who we are',
    body: [
      'Smart Touch Appliances (www.smarttouchappliances.com) is an independent company providing doorstep appliance repair in Bengaluru, Karnataka, India. We are not affiliated with, or authorised by, any appliance manufacturer. In this policy, "we", "us" and "our" mean Smart Touch Appliances.',
    ],
  },
  {
    title: 'Information we collect',
    body: [
      'Information you give us: when you call us, message us on WhatsApp or use the booking form, we receive the details you share, such as your name, phone number, area or address in Bengaluru, the appliance and the problem you describe.',
      'The booking form on our website does not store your details on our website. When you submit it, it opens WhatsApp with your message filled in, and the message reaches us only if you send it. WhatsApp handles that message under its own privacy policy.',
      'Information collected automatically: when you visit the website, Google Analytics, Google Tag Manager and Google Ads collect usage information through cookies and similar technologies. This can include the pages you visit, the device and browser you use, your approximate location, how you reached our site (for example, from a Google ad), and whether you tapped a call or WhatsApp button.',
    ],
  },
  {
    title: 'How we use your information',
    list: [
      'To respond to your enquiry, schedule a technician visit and carry out the repair.',
      'To give you an estimate, keep a record of the work done and honour our warranty.',
      'To contact you about your booking or a follow-up on the same repair.',
      'To understand how visitors use our website and to measure how well our Google ads work, so we can improve both.',
    ],
    after: 'We do not sell your personal information, and we do not send you marketing messages unless you ask us to.',
  },
  {
    title: 'Who we share it with',
    list: [
      'Our technicians, so they can reach you and repair your appliance.',
      'Google, which provides our website analytics and advertising measurement. You can read how Google uses this information at policies.google.com/technologies/partner-sites.',
      'Authorities, if the law requires us to.',
    ],
  },
  {
    title: 'Cookies and your choices',
    body: [
      'You can block or delete cookies in your browser settings. You can opt out of Google Analytics with the Google Analytics opt-out browser add-on, and you can turn off personalised ads at adssettings.google.com. The website will still work if you block cookies.',
    ],
  },
  {
    title: 'How long we keep it',
    body: [
      'We keep booking and repair details for as long as we need them to provide the service and the 365 day warranty, and for any longer period the law requires (for example, for accounts and tax). We then delete them. Google keeps analytics data for the period set in our Google Analytics account.',
    ],
  },
  {
    title: 'Your rights',
    body: [
      'Under India\'s Digital Personal Data Protection Act, 2023, you can ask us what personal information we hold about you, ask us to correct or delete it, and withdraw any consent you gave. To do this, call, WhatsApp or email us using the details below. We will reply within a reasonable time.',
    ],
  },
  {
    title: 'Keeping your information safe',
    body: [
      'Only the people who need your details to serve you can see them, and we take reasonable care to protect them. No method of sending or storing information is completely secure, but we work to keep your information safe.',
    ],
  },
  {
    title: 'Children',
    body: [
      'Our services are meant for adults arranging repairs at their home. We do not knowingly collect information from children under 18.',
    ],
  },
  {
    title: 'Changes to this policy',
    body: [
      'If we change this policy, we will update it on this page and change the date at the top.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="space-y-10 sm:space-y-12 pb-12 sm:pb-16 pt-4 sm:pt-8 bg-white text-stone-900">
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 border border-sky-100 bg-sky-50 text-center">
          <div className="max-w-3xl mx-auto space-y-4">
            <h1 className="text-3xl sm:text-5xl font-black text-stone-900">Privacy Policy</h1>
            <p className="text-stone-700 text-base sm:text-lg">
              How we collect, use and protect your information.
            </p>
            <p className="text-stone-600 text-sm">Last updated: {UPDATED}</p>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        {sections.map((s) => (
          <div key={s.title} className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900">{s.title}</h2>
            {s.body?.map((p) => (
              <p key={p} className="text-stone-700 leading-relaxed">{p}</p>
            ))}
            {s.list && (
              <ul className="list-disc pl-5 space-y-1.5 text-stone-700 leading-relaxed">
                {s.list.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {s.after && <p className="text-stone-700 leading-relaxed">{s.after}</p>}
          </div>
        ))}

        <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5 sm:p-6 space-y-2">
          <h2 className="text-xl font-bold text-stone-900">Contact us</h2>
          <p className="text-stone-700">Smart Touch Appliances, doorstep service across Bengaluru, Karnataka, India.</p>
          <p className="text-stone-700">
            Phone and WhatsApp:{' '}
            <a href={`tel:${PHONE}`} className="font-bold text-sky-700 hover:underline">{PHONE_LABEL}</a>
          </p>
          <p className="text-stone-700">
            Email:{' '}
            <a href={`mailto:${EMAIL}`} className="font-bold text-sky-700 hover:underline">{EMAIL}</a>
          </p>
          <p className="text-stone-700">
            See also our <Link href="/about/pricing-policy" className="font-bold text-sky-700 hover:underline">Pricing &amp; Warranty Policy</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
