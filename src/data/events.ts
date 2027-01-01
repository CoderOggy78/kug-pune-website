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
  judging: 'The judging format included an AI-powered voice round with Chakra, HackerRank’s AI interviewer, followed by a review from the organising team.',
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


// Date, timezone, free registration and access details verified against the Luma listing.
// Speaker credentials supplied by the event organizer.
export const GSOC_2027 = {
  id: 'decoding-gsoc-2027',
  title: 'Decoding GSoC 2027',
  subtitle: 'Your roadmap to open source',
  date: 'Saturday, 9 January 2027',
  time: '7:00–8:30 PM IST',
  startAt: '2027-01-09T19:00:00+05:30',
  endAt: '2027-01-09T20:30:00+05:30',
  format: 'Online session',
  registrationUrl: 'https://luma.com/t9j6zo6s?tk=twlhBH',
  communityUrl: 'https://chat.whatsapp.com/EjBcdnXgS0c5P7q71Sxvfb',
  posterUrl: '/assets/gsoc-open-source-journey.png',
  description: 'From choosing an organisation to your first contribution and a strong proposal. Build your GSoC preparation roadmap with contributors who have been through the journey.',
  speakers: [
    {
      name: 'Atharva Mhaske',
      linkedin: 'https://www.linkedin.com/in/atharvaxdevs/',
      credential: 'GSoC 2026 contributor · OpenScienceLabs',
      background: 'OpenTelemetry member & contributor · Curator of gofunc.xyz',
    },
    {
      name: 'Yash Mahakal',
      linkedin: 'https://www.linkedin.com/in/yash-mahakal/',
      credential: 'GSoC 2026 contributor · Meshery',
      background: 'CNCF Kubestronaut · DevOps & Cloud Engineer at InfrAudit',
    },
  ],
  topics: [
    { title: 'Understand the ecosystem', description: 'How open source and GSoC work, and how to find organisations and projects that fit your interests.' },
    { title: 'Make your first contribution', description: 'Choose meaningful work and communicate effectively with maintainers and mentors.' },
    { title: 'Build a stronger proposal', description: 'Turn a project idea into a compelling proposal and avoid common application mistakes.' },
    { title: 'Plan your 2027 journey', description: 'Learn from a contributor’s firsthand experience, build a preparation roadmap and bring your questions to the live Q&A.' },
  ],
  audience: 'For aspiring GSoC contributors, students, developers and anyone curious about open source. No prior open-source experience required.',
  access: 'Register on Luma and join the community. The meeting link will be shared one hour before the session.',
};

export const CODE_TO_CONTEST = {
  id: 'from-code-to-contest',
  title: 'From Code to Contest',
  subtitle: 'An Introduction to Competitive Programming',
  date: 'Sunday, 17 January 2027',
  time: '8:00–9:00 PM IST',
  startAt: '2027-01-17T20:00:00+05:30',
  endAt: '2027-01-17T21:00:00+05:30',
  format: 'Online via Google Meet',
  registrationUrl: 'https://luma.com/0by4nmai',
  posterUrl: '/assets/from-code-to-contest.png',
  topics: [
    'Data structures, algorithms, and how to break down a problem',
    'Competitive programming platforms, ratings, and ICPC',
    'Common beginner mistakes and a practical preparation roadmap',
  ],
};
