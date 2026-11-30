/**
 * Valve Selection & Application Engineering.
 *
 * Source: "Valve Selection & Application Engineering.docx". Every statement on
 * the page is taken from that document; the headings group and name its own
 * points, and nothing is added to what KONIN states there.
 *
 * This is a consultation service, not a product category, so it is not part of
 * `categories` (which drives the catalogue routes, product counts and the home
 * page capability panels). It is listed alongside them in the Products menu.
 */
export const valveSelection = {
  path: '/products/valve-selection',
  name: 'Valve Selection & Application Engineering',
  /** Short enough for one line in the Products dropdown. */
  navName: 'Valve Selection & Engineering',
  tagline: 'Right valve, right application',

  /** The intro, short enough for the hero's three-line lead on a phone. */
  heroLead:
    'Expert consultation and application-based guidance to select the right industrial valve for your operating requirements.',
  intro:
    'At KONIN VALVES, we provide expert technical consultation and application-based guidance to help customers select the right industrial valves for their specific operating requirements.',
  assist:
    'Our team assists in identifying the most suitable valve type, design, material, size, pressure rating and end connection based on process conditions and application needs.',
  support:
    'We offer technical support for valve selection across various industries, ensuring reliable operation, optimal flow control, improved process efficiency and long-term performance.',

  /** The six things the team helps identify — the list in `assist`, in order. */
  parameters: [
    { label: 'Valve type', note: 'Ball, butterfly, gate, globe, check or control' },
    { label: 'Design', note: 'Suited to the process conditions' },
    { label: 'Material', note: 'Matched to fluid compatibility and operating conditions' },
    { label: 'Size', note: 'Valve sizing and specification' },
    { label: 'Pressure rating', note: 'Set by pressure, temperature and flow' },
    { label: 'End connection', note: 'Suited to the application' },
  ],

  /** The four results named in `support`. */
  outcomes: [
    'Reliable operation',
    'Optimal flow control',
    'Improved process efficiency',
    'Long-term performance',
  ],

  /** "Our Consultation Services Include" — all seven, in the document's order. */
  services: [
    {
      title: 'Application-based selection',
      body: 'Industrial valve selection based on application requirements.',
    },
    {
      title: 'Valve type guidance',
      body: 'Technical guidance on ball, butterfly, gate, globe, check and control valves.',
    },
    {
      title: 'Material selection',
      body: 'Material selection based on fluid compatibility and operating conditions.',
    },
    {
      title: 'Duty assessment',
      body: 'Pressure, temperature and flow requirement assessment.',
    },
    {
      title: 'Sizing & specification',
      body: 'Valve sizing and specification recommendations.',
    },
    {
      title: 'Customized solutions',
      body: 'Customized valve solutions for specific industrial applications.',
    },
    {
      title: 'Replacement & upgradation',
      body: 'Technical assistance for replacement and upgradation of existing valves.',
    },
  ],

  commitment: {
    lead: 'Providing the right valve solution for the right application,',
    rest: 'ensuring performance, reliability and operational efficiency.',
    pillars: ['Performance', 'Reliability', 'Operational efficiency'],
  },
} as const
