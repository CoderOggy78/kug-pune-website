export interface CommunityPartnership {
  id: string;
  title: string;
  organizer: string;
  role: string;
  status: 'active' | 'concluded';
  url?: string;
  registerUrl?: string;
  logo?: string;
  description: string;
}

export interface CommunityLinks {
  whatsapp: string;
  linkedin: string;
  instagram: string;
  github: string;
  email: string;
  hack2skillEvent: string;
}

export const KCD_PUNE = {
  id: 'kcd-pune-2027',
  title: 'Kubernetes Community Days Pune 2027',
  organizer: 'Cloud Native Pune',
  role: 'Community Partner',
  status: 'active' as const,
  url: 'https://kcdpune.com/',
  registerUrl: 'https://www.goavo.ai/events/ticket/fillup?id=6b348ac231ffd796a14a9199',
  logo: '/assets/kcd-pune-2027.webp',
  date: '13 February 2027',
  venue: "Marigold Banquets ’N’ Conventions, Bavdhan, Pune",
  discount: 'KOTLIN10',
  newYearSale: {
    date: '1 January 2027 only',
    closesAt: '2027-01-02T00:00:00+05:30',
    poster: '/assets/kcd-pune-new-year-sale.png',
    offers: [
      { code: 'KOTLINHNY20', savings: '20% off', ticket: 'Session ticket' },
      { code: 'KOTLINHNY27', savings: '27% off', ticket: 'Workshop ticket' },
    ],
  },
  description: 'Join Cloud Native Pune for a day of Kubernetes, cloud native technology, open source and AI.',
};

export const COMMUNITY_INFO = {
  name: 'Kotlin Pune User Group',
  shortName: 'KUG Pune',
  tagline: 'Where Pune Builds with Kotlin.',
  subTagline: 'An independent developer community connecting engineers, students, and open-source contributors across Pune.',
  location: 'Pune, Maharashtra, India',
  established: '2024',
  links: {
    whatsapp: 'https://chat.whatsapp.com/EjBcdnXgS0c5P7q71Sxvfb',
    linkedin: 'https://www.linkedin.com/company/kotlin-user-group-pune',
    instagram: 'https://www.instagram.com/kugpune?avpt=MXJpeXBxbnR0bzM5bg%3D%3D',
    github: 'https://github.com/kugpune',
    email: 'vishwanathbarve1@gmail.com',
    hack2skillEvent: 'https://hack2skill.com/event/promptwars-x-kotlin-user-group-pune',
  } as CommunityLinks,
  values: [
    {
      title: 'Technical Depth',
      description: 'We focus on real engineering challenges—idiomatic Kotlin, concurrency with coroutines, compiler internals, and architecture patterns.',
    },
    {
      title: 'Open Collaboration',
      description: 'Whether you are writing your first Kotlin function or optimizing production multiplatform binaries, everyone has something to learn and share.',
    },
    {
      title: 'Builder Mindset',
      description: 'We don’t just listen to talks. We write code, build open source libraries, compete in hackathons, and solve real problems together.',
    },
    {
      title: 'Community First',
      description: 'Run by developers for developers. Free from gatekeeping, corporate bias, or paywalled knowledge.',
    },
  ],
  focusAreas: [
    {
      id: 'kotlin-core',
      title: 'Kotlin Fundamentals & Advanced',
      description: 'Deep dive into language syntax, null safety guarantees, type systems, DSLs, and functional programming constructs.',
      badge: 'Core Language',
    },
    {
      id: 'android',
      title: 'Modern Android Development',
      description: 'Jetpack Compose, Android Architecture Components, reactive flows, and performance profiling on real devices.',
      badge: 'Mobile Engineering',
    },
    {
      id: 'kmp',
      title: 'Kotlin Multiplatform (KMP)',
      description: 'Shared business logic across Android, iOS, Desktop, and Web while preserving native UI and platform performance.',
      badge: 'Cross-Platform',
    },
    {
      id: 'coroutines',
      title: 'Coroutines & Asynchronous Flow',
      description: 'Structured concurrency, non-blocking asynchronous execution, backpressure handling, and reactive channels.',
      badge: 'Concurrency',
    },
    {
      id: 'competitive-programming',
      title: 'Competitive Programming & Pre-Regionals',
      description: 'Algorithms, data structures, and ICPC Pre-Regional problem-solving using Kotlin’s concise and expressive standard library.',
      badge: 'Algorithms',
    },
    {
      id: 'backend-cloud',
      title: 'Server-Side & Cloud Kotlin',
      description: 'Building microservices and high-throughput APIs with Ktor, Spring Boot, and cloud-native serverless runtimes.',
      badge: 'Backend Systems',
    },
  ],
  partnerships: [
    KCD_PUNE,
    {
      id: 'winter-of-code-6',
      title: 'Winter of Code 6.0',
      organizer: 'IIIT Kalyani',
      role: 'Community Partner',
      status: 'active' as const,
      url: 'https://woc6.devfolio.co',
      logo: '/assets/woc6-logo.jpg',
      description:
        'Official community partner for Winter of Code 6.0 by IIIT Kalyani, supporting open-source contributors, student builders, and collaborative engineering.',
    },
    {
      id: 'elite-coders-woc',
      title: 'Winter of Code',
      organizer: 'Elite Coders',
      role: 'Community Partner',
      status: 'active' as const,
      url: 'https://www.winterofcode.xyz',
      registerUrl: 'https://winterofcode.xyz/kugpune',
      logo: '/assets/elite-coders-logo.jpg',
      description:
        'Official community partner for Elite Coders Winter of Code, empowering developers and students to ship real open-source contributions with dedicated community registration.',
    },
    {
      id: 'aws-sbg-iitj',
      title: 'AWS Student Builder Group',
      organizer: 'IIT Jodhpur',
      role: 'Community Partner',
      status: 'active' as const,
      url: 'https://aws-sbhl-iitj.vercel.app',
      logo: '/assets/aws-sbg-iitj-logo.png',
      description:
        'Official community partner with AWS Student Builder Group at IIT Jodhpur, collaborating on cloud-native engineering, AWS builder initiatives, and student developer communities.',
    },
    {
      id: 'cloud-community-days-2026',
      title: 'Cloud Community Days 2026',
      organizer: 'GDG Cloud Pune',
      role: 'Community Partner',
      status: 'concluded' as const,
      url: 'https://ccd.gdgcloudpune.in',
      logo: '/assets/gdg-cloud-pune-logo.jpg',
      description:
        'Official community partner for Cloud Community Days 2026 by GDG Cloud Pune, bringing together Pune’s cloud-native and developer ecosystems.',
    },
  ] as CommunityPartnership[],
  backedBy: [
    {
      id: 'jetbrains',
      name: 'JetBrains',
      badge: 'Backed by JetBrains',
      logo: '/assets/jetbrains-logo.png',
      url: 'https://www.jetbrains.com/',
      description:
        'JetBrains is the creator of the Kotlin programming language and industry-standard developer tools including IntelliJ IDEA, Kotlin Multiplatform tooling, and the K2 compiler. Backed by JetBrains, KUG Pune brings official Kotlin insights, language updates, and engineering best practices directly to Pune’s developer community.',
    },
    {
      id: 'google-for-education',
      name: 'Google for Education Community',
      badge: 'Google for Education Community',
      logo: '/assets/google-for-education-logo.png',
      url: 'https://edu.google.com/',
      description:
        'Google for Education empowers students, educators, and campus developer communities with modern Android, cloud, and collaborative learning technologies. Supported through the Google for Education Community, KUG Pune helps bridge university builders and aspiring engineers with hands-on workshops and real-world software craft.',
    },
    {
      id: 'api-community-pune',
      name: 'The API Community (API Community Pune)',
      badge: 'API Community Pune',
      logo: '/assets/api-community-logo.png',
      url: 'https://www.theapicommunity.org',
      description:
        'The API Community (API Community Pune) connects backend engineers, API architects, and developer groups around modern API design, distributed systems, and developer tooling. Supported by API Community Pune, KUG Pune collaborates on backend engineering, Ktor services, and cross-community initiatives.',
    },
    {
      id: 'oscode',
      name: 'OSCode',
      badge: 'OSCode Community',
      logo: '/assets/oscode-logo.jpg',
      url: 'https://www.communityx.in',
      description:
        'OSCode is a student and developer-led open-source and technical community ecosystem empowering builders across campuses through hackathons, workshops, and collaborative engineering.',
    },
    {
      id: 'swift-iitj',
      name: 'Swift Developer Group - IIT Jodhpur',
      badge: 'Swift Developer Group • IITJ',
      logo: '/assets/swift-iitj-logo.png',
      url: 'https://swiftdevelopergroup-iitj.vercel.app',
      description:
        'Swift Developer Group at IIT Jodhpur fosters Apple ecosystem engineering, Swift, and cross-platform mobile development. Collaborating across Kotlin Multiplatform and iOS tooling, they bridge native mobile communities.',
    },
    {
      id: 'hackerrank-svyasa',
      name: 'HackerRank Crew | S-Vyasa School of Technology',
      badge: 'HackerRank Crew • S-Vyasa',
      logo: '/assets/hackerrank-svyasa-logo.png',
      url: 'https://www.linkedin.com/company/hackerrank-crew-s-vyasa-school-of-technology',
      description:
        'HackerRank Campus Crew at S-Vyasa School of Technology empowers student developers with competitive programming, algorithmic problem-solving, and campus engineering initiatives.',
    },
  ],
};
