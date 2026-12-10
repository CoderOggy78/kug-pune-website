export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: 'Organizers' | 'Leadership' | 'Technical Team' | 'Community Management' | 'Social Media' | 'Assistive Core Team';
  bio: string;
  interests: string[];
  photo?: string;
  socials?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
  isLead?: boolean;
  isOrganizer?: boolean;
}

export const CORE_TEAM: TeamMember[] = [
  // 1. Community Organizers & Top Leadership
  {
    id: 'vishwanath-barve',
    name: 'Vishwanath Barve',
    role: 'Community Organizer & Lead',
    department: 'Organizers',
    bio: 'Founding community organizer and lead for Kotlin User Group Pune. Drives community vision, developer ecosystem partnerships, and flagship technical initiatives.',
    interests: ['Community Leadership', 'Ecosystem Strategy', 'Kotlin & Android Architecture'],
    isLead: true,
    isOrganizer: true,
    socials: {
      linkedin: 'https://www.linkedin.com/in/vishwanathbarve',
      github: 'https://github.com/vishwanathbarve',
    },
  },
  {
    id: 'sahil-jadhav',
    name: 'Sahil Jadhav',
    role: 'Co-Organizer',
    department: 'Organizers',
    bio: 'Co-organizer of KUG Pune. Coordinates community roadmaps, technical symposiums, hackathon partnerships, and campus outreach across Pune.',
    interests: ['Developer Community', 'Hackathons', 'Open Source'],
    isLead: true,
    isOrganizer: true,
    socials: {
      linkedin: 'https://www.linkedin.com/in/sahil-jadhav',
    },
  },
  {
    id: 'shravan-shidruk',
    name: 'Shravan Shidruk',
    role: 'Co-Organizer',
    department: 'Organizers',
    bio: 'Co-organizer of KUG Pune. Focuses on developer experience, hands-on workshop operations, and student mentorship across engineering colleges.',
    interests: ['Mobile Engineering', 'Technical Workshops', 'Community Operations'],
    isLead: true,
    isOrganizer: true,
    socials: {
      linkedin: 'https://www.linkedin.com/in/shravan-shidruk',
    },
  },

  // 2. Department Leads
  {
    id: 'prajwal-tupe',
    name: 'Prajwal Tupe',
    role: 'Community Management Lead',
    department: 'Leadership',
    bio: 'Oversees community operations, volunteer teams, attendee onboarding, and strategic partner coordination for KUG Pune.',
    interests: ['Community Operations', 'Volunteer Management', 'Developer Relations'],
    isLead: true,
    socials: {
      linkedin: 'https://www.linkedin.com/in/prajwal-tupe',
    },
  },
  {
    id: 'viraj-jamdhade',
    name: 'Viraj Jamdhade',
    role: 'Technical Team Lead',
    department: 'Leadership',
    bio: 'Leads technical initiatives, architecture reviews, workshop curriculums, and open-source project development at KUG Pune.',
    interests: ['Kotlin Multiplatform', 'Android Architecture', 'Coroutines', 'Compiler Plugins'],
    isLead: true,
    socials: {
      linkedin: 'https://www.linkedin.com/in/viraj-jamdhade',
      github: 'https://github.com/virajjamdhade',
    },
  },
  {
    id: 'anubhav-anand',
    name: 'Anubhav Anand',
    role: 'Social Media Head',
    department: 'Leadership',
    bio: 'Heads digital presence, technical storytelling, and visual announcements across all official KUG Pune media channels.',
    interests: ['Brand Strategy', 'Technical Writing', 'Developer Advocacy'],
    isLead: true,
    socials: {
      linkedin: 'https://www.linkedin.com/in/anubhav-anand',
    },
  },
  {
    id: 'madhura-katre',
    name: 'Madhura Katre',
    role: 'Acting Lead',
    department: 'Leadership',
    bio: 'Serves as Acting Lead on the KUG Pune leadership team, coordinating community initiatives, cross-team execution, and ecosystem outreach.',
    interests: ['Community Leadership', 'Content Strategy', 'Ecosystem Outreach'],
    isLead: true,
    socials: {
      linkedin: 'https://www.linkedin.com/in/madhura-katre',
    },
  },

  // 3. Technical Team Members
  {
    id: 'swagat-chougule',
    name: 'Swagat Chougule',
    role: 'Technical Team Member',
    department: 'Technical Team',
    bio: 'Contributes to hands-on coding workshops, live demonstrations, and tooling for community hackathons.',
    interests: ['Android SDK', 'Jetpack Compose', 'Kotlin Coroutines'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/swagat-chougule',
    },
  },
  {
    id: 'akshay-jadhav',
    name: 'Akshay Jadhav',
    role: 'Technical Team Member',
    department: 'Technical Team',
    bio: 'Focuses on backend systems with Kotlin, RESTful API design, and asynchronous server development.',
    interests: ['Ktor', 'Spring Boot', 'Cloud Microservices'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/akshay-jadhav',
    },
  },
  {
    id: 'mohit-fegade',
    name: 'Mohit Fegade',
    role: 'Technical Team Member',
    department: 'Technical Team',
    bio: 'Active in competitive programming, algorithms track, and code challenge preparations for students.',
    interests: ['Data Structures', 'Competitive Programming', 'Algorithms'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/mohit-fegade',
    },
  },
  {
    id: 'disha-pure',
    name: 'Disha Pure',
    role: 'Technical Team Member',
    department: 'Technical Team',
    bio: 'Focuses on modern UI engineering with Jetpack Compose and reactive programming paradigms in Kotlin.',
    interests: ['UI/UX Implementation', 'Jetpack Compose', 'Mobile State Management'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/disha-pure',
    },
  },
  {
    id: 'om-dangi',
    name: 'Om Dangi',
    role: 'Technical Team Member',
    department: 'Technical Team',
    bio: 'Supports technical logistics, environment setups, and repository maintenance for community codebases.',
    interests: ['Tooling', 'Gradle Build System', 'Open Source'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/om-dangi',
    },
  },
  {
    id: 'sara-tamboli',
    name: 'Sara Tamboli',
    role: 'Technical Team Member',
    department: 'Technical Team',
    bio: 'Curates practical programming exercises, beginner track workshops, and Kotlin documentation walkthroughs.',
    interests: ['Kotlin Fundamentals', 'Object-Oriented Design', 'Documentation'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/sara-tamboli',
    },
  },
  {
    id: 'rucha-katte',
    name: 'Rucha Katte',
    role: 'Technical Team Member',
    department: 'Technical Team',
    bio: 'Builds starter repositories and participates in technical mentoring for newcomers to the ecosystem.',
    interests: ['Application Architecture', 'Clean Code', 'Kotlin DSLs'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/rucha-katte',
    },
  },

  // 4. Community Management Team Members
  {
    id: 'kartik-wadalkar',
    name: 'Kartik Wadalkar',
    role: 'Community Management Member',
    department: 'Community Management',
    bio: 'Coordinates attendee communication, event check-ins, and logistics coordination for Pune developer gatherings.',
    interests: ['Event Logistics', 'Member Onboarding', 'Community Support'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/kartik-wadalkar',
    },
  },
  {
    id: 'parth-mane',
    name: 'Parth Mane',
    role: 'Community Management Member',
    department: 'Community Management',
    bio: 'Assists in campus reachouts, college ambassador networks, and cross-community developer engagements.',
    interests: ['Student Outreach', 'College Chapters', 'Hackathons'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/parth-mane',
    },
  },
  {
    id: 'rohit-suryawanshi',
    name: 'Rohit Suryawanshi',
    role: 'Community Management Member',
    department: 'Community Management',
    bio: 'Drives member engagement, discussion channels, and feedback loops to continuously improve meetup experiences.',
    interests: ['Community Operations', 'Feedback Systems', 'Event Moderation'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/rohit-suryawanshi',
    },
  },
  {
    id: 'bishal-saha',
    name: 'Bishal Saha',
    role: 'Community Management Member',
    department: 'Community Management',
    bio: 'Manages query resolution on WhatsApp and community channels, fostering a helpful environment for all members.',
    interests: ['Developer Relations', 'Member Success', 'Knowledge Sharing'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/bishal-saha',
    },
  },
  {
    id: 'krishna-jadhav',
    name: 'Krishna Jadhav',
    role: 'Community Management Member',
    department: 'Community Management',
    bio: 'Coordinates venue coordination, volunteer rosters, and on-ground meetup operations.',
    interests: ['Venue Operations', 'Event Coordination', 'Team Support'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/krishna-jadhav',
    },
  },
  {
    id: 'rehan-shaikh',
    name: 'Rehan Shaikh',
    role: 'Community Management Member',
    department: 'Community Management',
    bio: 'Engages with local engineering colleges and developer clubs across Pune to expand community participation.',
    interests: ['Partnerships', 'Community Growth', 'Student Networks'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/rehan-shaikh',
    },
  },
  {
    id: 'udayan-duane',
    name: 'Udayan Duane',
    role: 'Community Management Member',
    department: 'Community Management',
    bio: 'Ensures seamless operations, community guideline adherence, and welcoming onboarding for new joiners.',
    interests: ['Community Standards', 'Event Hospitality', 'Member Experience'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/udayan-duane',
    },
  },

  // 5. Social Media & Outreach Team Members
  {
    id: 'aditi-gore',
    name: 'Aditi Gore',
    role: 'Social Media Team Member',
    department: 'Social Media',
    bio: 'Crafts technical updates, event highlights, and announcement visuals for LinkedIn and Instagram.',
    interests: ['Social Copywriting', 'Visual Design', 'Developer Stories'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/aditi-gore',
    },
  },
  {
    id: 'samruddhi-lavale',
    name: 'Samruddhi Lavale',
    role: 'Social Media Team Member',
    department: 'Social Media',
    bio: 'Coordinates visual assets, banner distributions, and campaign calendars for community milestones.',
    interests: ['Media Planning', 'Asset Coordination', 'Creative Design'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/samruddhi-lavale',
    },
  },
  {
    id: 'om-kodilkar',
    name: 'Om Kodilkar',
    role: 'Social Media Team Member',
    department: 'Social Media',
    bio: 'Engages with community posts, shares event stories, and manages live social coverage during meetups.',
    interests: ['Live Coverage', 'Engagement Tactics', 'Digital Media'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/om-kodilkar',
    },
  },
  {
    id: 'pranav-awate',
    name: 'Pranav Awate',
    role: 'Social Media Team Member',
    department: 'Social Media',
    bio: 'Analyzes engagement metrics and crafts outreach posts to amplify KUG Pune across Pune’s developer ecosystem.',
    interests: ['Community Analytics', 'Developer Outreach', 'Growth Campaigns'],
    socials: {
      linkedin: 'https://www.linkedin.com/in/pranav-awate',
    },
  },

  // 6. Assistive Core Team Members
  {
    id: 'manaswi-mahurkar',
    name: 'Manaswi Mahurkar',
    role: 'Assistive Core Team Member',
    department: 'Assistive Core Team',
    bio: 'Supports core team operations, community initiatives, and event execution across KUG Pune.',
    interests: ['Community Operations', 'Event Support', 'Kotlin Ecosystem'],
  },
  {
    id: 'kirti-chormale',
    name: 'Kirti Chormale',
    role: 'Assistive Core Team Member',
    department: 'Assistive Core Team',
    bio: 'Supports core team operations, community initiatives, and event execution across KUG Pune.',
    interests: ['Community Operations', 'Event Support', 'Kotlin Ecosystem'],
  },
  {
    id: 'mansi-tanna',
    name: 'Mansi Tanna',
    role: 'Assistive Core Team Member',
    department: 'Assistive Core Team',
    bio: 'Supports core team operations, community initiatives, and event execution across KUG Pune.',
    interests: ['Community Operations', 'Event Support', 'Kotlin Ecosystem'],
  },
  {
    id: 'parth-mangire',
    name: 'Parth Mangire',
    role: 'Assistive Core Team Member',
    department: 'Assistive Core Team',
    bio: 'Supports core team operations, community initiatives, and event execution across KUG Pune.',
    interests: ['Community Operations', 'Event Support', 'Kotlin Ecosystem'],
  },
  {
    id: 'manvi-mittal',
    name: 'Manvi Mittal',
    role: 'Assistive Core Team Member',
    department: 'Assistive Core Team',
    bio: 'Supports core team operations, community initiatives, and event execution across KUG Pune.',
    interests: ['Community Operations', 'Event Support', 'Kotlin Ecosystem'],
  },
];
