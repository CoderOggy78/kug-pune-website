export interface EventItem {
  id: string;
  title: string;
  slug: string;
  category: 'Hackathon' | 'Meetup' | 'Workshop' | 'Competitive Programming';
  status: 'upcoming' | 'ongoing' | 'completed';
  date: string;
  time: string;
  format: 'In-Person' | 'Online' | 'Hybrid';
  location: string;
  venueDetails?: string;
  shortDescription: string;
  fullDescription: string;
  registrationUrl?: string;
  posterUrl?: string;
  partner?: string;
  agenda?: { time: string; title: string; description?: string }[];
  tracks?: string[];
}

export const COMMUNITY_EVENTS: EventItem[] = [
  {
    id: 'promptwars-kug-pune',
    title: 'PromptWars x Kotlin User Group Pune',
    slug: 'promptwars-x-kotlin-user-group-pune',
    category: 'Hackathon',
    status: 'completed',
    date: 'Concluded • Past Sprint',
    time: 'Full Day Sprint • 10:00 AM IST onwards',
    format: 'Hybrid',
    location: 'Pune, Maharashtra & Online',
    venueDetails: 'Pune Tech Hub / College Campus Partner (exact venue shared upon registration confirmation)',
    partner: 'Hack2Skill & Build with AI',
    shortDescription: 'An AI-assisted vibe coding and rapid prototyping hackathon co-hosted with Hack2Skill. Build intelligent solutions, mobile experiences, and modern Kotlin apps.',
    fullDescription: `PromptWars x Kotlin User Group Pune brings the energy of rapid AI-assisted development ("vibe coding") together with the reliability of Kotlin engineering. In this collaborative sprint, developers, student builders, and engineering teams leverage state-of-the-art AI developer tooling alongside modern Kotlin, Android, and KMP architecture to construct functional, production-ready prototypes within hours.

Whether you are crafting intelligent agent interfaces, mobile-first Android workflows, or cross-platform applications, this hackathon tests your ability to translate system vision into working software at lightning speed.`,
    registrationUrl: 'https://hack2skill.com/event/promptwars-x-kotlin-user-group-pune',
    posterUrl: '/assets/promptwars-banner.png',
    tracks: [
      'Modern Android & Jetpack Compose Apps with AI Co-pilots',
      'Kotlin Multiplatform (KMP) Cross-Platform Prototypes',
      'Autonomous Agent Tools & System Developer Utilities',
      'Student Innovation & Open Theme',
    ],
    agenda: [
      { time: '10:00 AM', title: 'Check-in, Team Formation & Keynote', description: 'Opening remarks from KUG Pune and Hack2Skill organizers.' },
      { time: '10:45 AM', title: 'Problem Statements & Challenge Reveal', description: 'Release of specialized tracks and prompt-engineering criteria.' },
      { time: '11:15 AM', title: 'Hacking Sprint Begins', description: 'Continuous prototyping with on-ground technical mentors.' },
      { time: '02:00 PM', title: 'Midway Architecture Check-in', description: 'Reviewing prototype viability, clean architecture, and prompt hygiene.' },
      { time: '05:00 PM', title: 'Submissions Close & Live Demos', description: 'Pitching live demos directly to the judging panel.' },
      { time: '06:15 PM', title: 'Winners Announcement & Community Networking', description: 'Celebrating top teams, swag distribution, and open networking.' },
    ],
  },
];

export const SECRET_SANTA_HACKATHON = {
  title: 'Secret Santa Hackathon 2026',
  date: '31 December 2026 – 1 January 2027',
  teamSize: '3 members, including the team leader',
  organizers: 'Kotlin User Group Pune × HackerRank Campus Crew, S-VYASA',
  judging: 'Projects go through an AI-powered voice judging round with Chakra, HackerRank’s AI interviewer, followed by a review from the organising team.',
  registrationUrl: 'https://forms.gle/GJZeRPM3map76Qeo6',
  whatsappUrl: 'https://chat.whatsapp.com/JThQmUiL4fwHFQ9A3R7SAn',
  rewards: [
    {
      audience: 'Top 3 teams',
      items: [
        'HackerRank-certified Certificate of Recognition',
        'HackerRank Infinity Plan',
        'Mock interview credits',
        'Access to 1,500+ AI tools',
      ],
    },
    {
      audience: 'Every participant',
      items: [
        '5,000 Gnani AI credits',
        'HackerRank-certified Certificate of Participation',
      ],
    },
  ],
};
