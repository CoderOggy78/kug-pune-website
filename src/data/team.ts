export interface SocialLink {
  label: string;
  url: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: 'Organizers' | 'Leadership' | 'Technical Team' | 'Community Management' | 'Social Media' | 'Assistive Core Team';
  photo?: string;
  photoPosition?: string;
  bio: string;
  achievements?: string[];
  interests?: string[];
  linkedin?: string;
  github?: string;
  website?: string;
  socialLinks?: SocialLink[];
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
    role: 'Community Organizer and Lead',
    department: 'Organizers',
    photo: '/assets/team/vishwanath-barve.jpg',
    photoPosition: 'object-center',
    bio: 'Community Organizer and Lead at Kotlin User Group Pune, serving as Program Manager at OSCode and Research Intern at IIT Gandhinagar. Dedicated to building strong technical communities and competitive programming culture.',
    achievements: [
      'Program Manager at OSCode • Research Intern at IIT Gandhinagar',
      '3x ICPC Rank Holder & Highest Honors in ICPC',
      'Peak Global Top 50 on CodeChef • Top 1% Globally in Competitive Programming',
      'MIEC National Finalist • Open Source Mentor & Hackathon Jury',
      'Community Lead at AWS SBG & Swift Programming Club, IIT Jodhpur',
    ],
    interests: ['Community Leadership', 'Competitive Programming', 'Ecosystem Strategy'],
    isLead: true,
    isOrganizer: true,
  },
  {
    id: 'sahil-jadhav',
    name: 'Sahil Jadhav',
    role: 'Co-Organizer',
    department: 'Organizers',
    photo: '/assets/team/sahil-jadhav.jpg',
    photoPosition: 'object-center',
    bio: 'Co-Organizer at Kotlin User Group Pune, Co-Head of Operations at Google ELP Pune, and Campus Lead for Google ELP Groups. Serves as Technical Lead for AWS SBG and PR Team Member at Trinity Academy of Engineering.',
    achievements: [
      'Co-Head of Operations, Google ELP Pune & Campus Lead, Google ELP Groups',
      'Technical Lead, AWS SBG & PR Team Member at Trinity Academy of Engineering',
      'GDGoC WOW Volunteer',
    ],
    interests: ['Community Operations', 'AWS & Cloud', 'Campus Outreach'],
    isLead: true,
    isOrganizer: true,
  },
  {
    id: 'shravan-shidruk',
    name: 'Shravan Shidruk',
    role: 'Co-Organizer',
    department: 'Organizers',
    photo: '/assets/team/shravan-shidruk.jpg',
    photoPosition: 'object-center',
    bio: 'Co-Organizer at Kotlin User Group Pune and Junior AI Engineer at Vista Ventures. Also serves as Co-Lead of Python Developer Group Satara and Technical Head of AWS Student Builder Group at GSMCOE, Pune.',
    achievements: [
      'Junior AI Engineer @ Vista Ventures • Ex-Intern at Innomatics Research Labs',
      'Co-Lead, Python Developer Group (PDG) Satara',
      'Technical Head, AWS Student Builder Group — GSMCOE, Pune',
    ],
    interests: ['AI Engineering', 'Python & Cloud', 'Community Leadership'],
    isLead: true,
    isOrganizer: true,
  },

  // 2. Department Leads
  {
    id: 'prajwal-tupe',
    name: 'Prajwal Tupe',
    role: 'Community Management Lead',
    department: 'Leadership',
    photo: '/assets/team/prajwal-tupe.jpg',
    photoPosition: 'object-[50%_25%]',
    bio: 'Community Management Lead at KUG Pune and AWS SBG Lead at Zeal College of Engineering and Research, Pune. Coordinates community operations, campus developer programs, and technical events.',
    achievements: [
      'Organized SIH 2025 Internals at ZCOER',
      'AWS SBG Lead at Zeal College of Engineering and Research, Pune',
    ],
    interests: ['Community Operations', 'Event Leadership', 'AWS & Cloud'],
    isLead: true,
  },
  {
    id: 'viraj-jamdhade',
    name: 'Viraj Jamdhade',
    role: 'Technical Team Lead',
    department: 'Leadership',
    photo: '/assets/team/viraj-jamdhade.jpg',
    photoPosition: 'object-center',
    bio: 'Technical Team Lead at Kotlin User Group Pune and CSE undergrad at Pimpri Chinchwad University. Focuses on systems programming, GPU computing (CUDA & OpenCL), computer graphics, and real-time rendering.',
    achievements: [
      'Google Student Ambassador & Google ELP Advisory Team (Pune Region)',
      '500+ Technical Contributions to PCU R&D Technical Team',
      'Competitive Programming Co-Lead at MLSC, Pimpri Chinchwad University',
      'Systems, GPU Computing (CUDA/OpenCL), OpenGL & Real-Time Rendering',
    ],
    interests: ['Systems & GPU', 'Kotlin & C++', 'Computer Graphics'],
    isLead: true,
  },
  {
    id: 'anubhav-anand',
    name: 'Anubhav Anand',
    role: 'Social Media Team Lead',
    department: 'Leadership',
    photo: '/assets/team/anubhav-anand.jpg',
    photoPosition: 'object-center',
    bio: 'Social Media Team Lead at KUG Pune, driving content planning, event promotions, and digital community engagement. Also serves as Content & Marketing Lead at Concordia (DYPIU) and Campus Ambassador for E-Cell, IIT Bombay.',
    achievements: [
      'GirlScript Summer of Code 2026 Contributor (AI/Agents Track)',
      'Male Social Media Head — Google for Education Leadership Program (20+ colleges)',
      'Scaled Concordia (DYPIU) reach from ~2K to 15K views & led a 15-member team',
    ],
    interests: ['Social Strategy', 'Content & Marketing', 'Campus Outreach'],
    isLead: true,
  },
  {
    id: 'madhura-katre',
    name: 'Madhura Katre',
    role: 'Acting Lead',
    department: 'Leadership',
    photo: '/assets/team/madhura-katre.jpg',
    photoPosition: 'object-top',
    bio: 'Acting Lead at Kotlin User Group Pune and AI & Data Science undergrad (9.2 CGPA) at PCET’s NMIET, Pune. Focuses on Machine Learning, Deep Learning, Generative AI, and Agentic AI workflows using Python, PyTorch, LangChain, and CrewAI.',
    achievements: [
      'EthosAI — AI fairness and bias auditing platform',
      'VoiceX — Deep-learning music generation using LSTM & RNN',
      'Agent Pulse — Multi-agent research workflow built with LangChain',
    ],
    interests: ['AI & Data Science', 'Generative & Agentic AI', 'PyTorch & LangChain'],
    isLead: true,
  },

  // 3. Technical Team Members
  {
    id: 'swagat-chougule',
    name: 'Swagat Chougule',
    role: 'Technical Team Member',
    department: 'Technical Team',
    photo: '/assets/team/swagat-chougule.png',
    photoPosition: 'object-center',
    bio: 'Technical Team Member at Kotlin User Group Pune and Software Developer pursuing B.Tech at PICT (\'28). Focused on MERN Stack, Java, C++, SQL, and algorithmic problem-solving.',
    achievements: [
      '500+ LeetCode Problems Solved • MERN Stack, Java, C++, SQL',
      'PICT ’28 (9.33 GPA) • Member at PICT CSI Student Branch (PCSB)',
      'First Rank Holder in Maharashtra State Board (SSC — 100%)',
    ],
    interests: ['MERN Stack', 'Java & C++', 'Competitive Coding'],
  },
  {
    id: 'akshay-jadhav',
    name: 'Akshay Jadhav',
    role: 'Technical Team Member',
    department: 'Technical Team',
    photo: '/assets/team/akshay-jadhav.jpg',
    photoPosition: 'object-center',
    bio: 'Technical Team Member at Kotlin User Group Pune and Core Member at Google ELP Pune. Competitive programmer, Open Source Mentor, and NASA AWG Contributor.',
    achievements: [
      'ICPC Honorable Mention & 2x ICPC Competitor',
      'Core Member @ Google ELP Pune',
      'Open Source Mentor & NASA AWG Contributor',
    ],
    interests: ['Competitive Programming', 'Open Source', 'Kotlin & Systems'],
  },
  {
    id: 'mohit-fegade',
    name: 'Mohit Fegade',
    role: 'Technical Team Member',
    department: 'Technical Team',
    photo: '/assets/team/mohit-fegade.jpg',
    photoPosition: 'object-center',
    bio: 'Technical Team Member at Kotlin User Group Pune, Full-Stack Developer, and MLSC PCU Co-Lead. ICPC RSU 2026 Rank Holder, Postman Student Expert, open-source contributor, and NASA AWG Volunteer.',
    achievements: [
      'ICPC RSU 2026 Rank Holder',
      'Full-Stack Developer • Postman Student Expert',
      'MLSC PCU Co-Lead • Open Source Contributor & NASA AWG Volunteer',
    ],
    interests: ['Full-Stack Dev', 'Competitive Programming', 'Open Source'],
  },
  {
    id: 'disha-pure',
    name: 'Disha Pure',
    role: 'Technical Team Member',
    department: 'Technical Team',
    photo: '/assets/team/disha-pure.jpg',
    photoPosition: 'object-center',
    bio: 'Technical Team Member at Kotlin User Group Pune, AWS Student Builder Leader (’26–’27), and International Tech Speaker. Focused on Cybersecurity, Cloud Security, Cloud infrastructure, and AI/ML.',
    achievements: [
      'AWS Student Builder Leader ’26–’27',
      'AWS Certified • GIAC GFACT • 3× Microsoft Certified',
      'International Tech Speaker (Cybersecurity, Cloud Security & AI/ML)',
    ],
    interests: ['Cloud Security', 'Cybersecurity', 'AI/ML & Cloud'],
  },
  {
    id: 'om-dangi',
    name: 'Om Dangi',
    role: 'Technical Team Member',
    department: 'Technical Team',
    photo: '/assets/team/om-dangi.jpg',
    photoPosition: 'object-center',
    bio: 'Technical Team Member at Kotlin User Group Pune and Technical & Research Intern at Finucity. Previously Summer Research Intern at Vishwakarma University and Machine Learning Head at A.S.T.R.A Club-VU.',
    achievements: [
      'Technical & Research Intern at Finucity',
      'Summer Research Intern at Vishwakarma University (Predictive ML & PyTorch)',
      'Machine Learning Head at A.S.T.R.A Club-VU • Ex-AI Intern at EduPlusCampus',
    ],
    interests: ['Machine Learning', 'PyTorch & Python', 'Research'],
  },
  {
    id: 'sara-tamboli',
    name: 'Sara Tamboli',
    role: 'Technical Team Member',
    department: 'Technical Team',
    photo: '/assets/team/sara-tamboli.jpg',
    photoPosition: 'object-center',
    bio: 'Technical Team Member at Kotlin User Group Pune. Recently joined the community to collaborate on technical workshops, hands-on coding sessions, and developer initiatives across Pune.',
    interests: ['Technical Workshops', 'Kotlin Ecosystem', 'Community Learning'],
  },
  {
    id: 'rucha-katte',
    name: 'Rucha Katte',
    role: 'Technical Team Member',
    department: 'Technical Team',
    photo: '/assets/team/rucha-katte.jpg',
    photoPosition: 'object-top',
    bio: 'Technical Team Member at Kotlin User Group Pune and Information Technology undergrad at PICT (\'28). Currently a Research & Development Intern at C-DAC and Region Co-Lead at Google ELP Pune.',
    achievements: [
      'Research & Development Intern at C-DAC',
      'Region Co-Lead, Google ELP Pune',
      'Member & Research Intern, AWS Student Builder Group at PICT • Hacktoberfest Contributor',
    ],
    interests: ['Machine Learning', 'Public Speaking', 'Research'],
  },

  // 4. Community Management Team Members
  {
    id: 'kartik-wadalkar',
    name: 'Kartik Wadalkar',
    role: 'Community Management Member',
    department: 'Community Management',
    photo: '/assets/team/kartik-wadalkar.jpg',
    photoPosition: 'object-center',
    bio: 'Community Management Member at Kotlin User Group Pune, AI Agents & Chatbots Builder, and Microsoft Certified AI practitioner. Serves on the Google ELP Core Advisory Team Pune and contributes to NASA OSDR Analysis Working Group.',
    achievements: [
      'Google ELP Circle Core Advisory Team & Campus Lead — PVPIT',
      'NASA OSDR Analysis Working Group (AI/ML)',
      'Microsoft Certified AI • Nexus Spring of Code (NSoC) ’26 Contributor',
    ],
    interests: ['AI Agents & Chatbots', 'Community Leadership', 'Open Source'],
  },
  {
    id: 'parth-mane',
    name: 'Parth Mane',
    role: 'Community Management Member',
    department: 'Community Management',
    photo: '/assets/team/parth-mane.jpg',
    photoPosition: 'object-center',
    bio: 'Community Management Member at Kotlin User Group Pune and Backend AI Engineer Intern at FlyRank AI. B.Tech student at DYPIU Akurdi focused on backend systems, AI/LLM workflows, DSA, and competitive programming.',
    achievements: [
      'Backend AI Engineer Intern at FlyRank AI',
      'Contributor & Ambassador at GirlScript Summer of Code (GSSoC ’26)',
      'ELP Circle Campus Lead — DYPIU (Google ELP Pune Circle)',
    ],
    interests: ['Backend & AI', 'DSA & CP (C++)', 'Open Source'],
  },
  {
    id: 'rohit-suryawanshi',
    name: 'Rohit Suryawanshi',
    role: 'Community Management Member',
    department: 'Community Management',
    photo: '/assets/team/rohit-suryawanshi.jpg',
    photoPosition: 'object-[50%_20%]',
    bio: 'Community Management Member at Kotlin User Group Pune and AI & ML student at NGI. Previously interned at FlyRank AI and served as Google ELP Campus Lead at NGI.',
    achievements: [
      'Intern at FlyRank AI',
      'Google ELP Campus Lead — NGI (Google ELP Pune Circle)',
      'AWS Certified Machine Learning – Specialty',
    ],
    interests: ['AI & ML', 'Community Operations', 'Campus Leadership'],
  },
  {
    id: 'bishal-saha',
    name: 'Bishal Saha',
    role: 'Community Management Member',
    department: 'Community Management',
    photo: '/assets/team/bishal-saha.jpg',
    photoPosition: 'object-[50%_12%]',
    bio: 'Community Management Member at Kotlin User Group Pune, Tech Lead at AWS SBG IIT Jodhpur, and AI/ML Lead at MLSA PCU. Active competitive programmer, Open Source Mentor, and Project Admin for NSoC’26 and GSSoC’26.',
    achievements: [
      'ICPC RSU 2026 Rank Holder',
      'Tech Lead @ AWS SBG IIT Jodhpur • AI/ML Lead @ MLSA PCU',
      'Open Source Mentor • 5x OSS Contributor • Project Admin @ NSoC’26 & GSSoC’26',
    ],
    interests: ['Competitive Programming', 'Open Source', 'AI/ML & Cloud'],
  },
  {
    id: 'krishna-jadhav',
    name: 'Krishna Jadhav',
    role: 'Community Management Member',
    department: 'Community Management',
    photo: '/assets/team/krishna-jadhav.jpg',
    photoPosition: 'object-top',
    bio: 'Community Management Member at Kotlin User Group Pune and CSE sophomore at Pimpri Chinchwad University. Cybersecurity practitioner focused on red-teaming and ethical hacking, Google Student Ambassador, and open-source builder.',
    achievements: [
      '4th @ ICPC RSU 2026 (ICPC RSU 2026 Rank Holder)',
      'Cybersecurity Practitioner (Red-Teaming & Ethical Hacking) • NASA AWG Volunteer',
      'Google Student Ambassador • Community Admin at MLSA PCU & Campus Lead at OSCG',
    ],
    interests: ['Cybersecurity', 'Red-Teaming', 'Open Source'],
  },
  {
    id: 'rehan-shaikh',
    name: 'Rehan Shaikh',
    role: 'Community Management Member',
    department: 'Community Management',
    photo: '/assets/team/rehan-shaikh.jpg',
    photoPosition: 'object-center',
    bio: 'Community Management Member at Kotlin User Group Pune, Co-Founder & CEO at Axior Labs, and President of Atom Robotics Club. Computer Engineering student at Vishwakarma University (VU’28) focused on Agentic AI, Cloud, IoT, and Open Source.',
    achievements: [
      'Co-Founder & CEO at Axior Labs • President @ Atom Robotics Club',
      'Open Source Mentor at Social Summer of Code (SSoC ’26)',
      'Ambassador & Contributor at GirlScript Summer of Code (GSSoC ’26)',
    ],
    interests: ['Agentic AI', 'Cloud & IoT', 'Open Source'],
  },
  {
    id: 'udayan-dusane',
    name: 'Udayan Dusane',
    role: 'Community Management Member',
    department: 'Community Management',
    photo: '/assets/team/udayan-dusane.jpg',
    photoPosition: 'object-center',
    bio: 'Community Management Member at Kotlin User Group Pune, AI & Software Product Builder, and Co-Founder of </Dev_Spark>. Bruno Champion and NASA OSDR AIML AWG Research Contributor focused on Python, GenAI, and backend engineering.',
    achievements: [
      'Co-Founder & Founding Community Builder @ </Dev_Spark> (550+ members)',
      'Bruno Champion @ Bruno • Research Contributor, NASA OSDR AIML AWG',
      'Ex-Data Science Intern at RSL (GenAI & Backend) • Founding Growth Fellow at Rilo Commit',
    ],
    interests: ['GenAI & Python', 'Backend Systems', 'Community Building'],
  },

  // 5. Social Media & Outreach Team Members
  {
    id: 'aditi-gore',
    name: 'Aditi Gore',
    role: 'Social Media Core Team Member',
    department: 'Social Media',
    photo: '/assets/team/aditi-gore.jpg',
    photoPosition: 'object-center',
    bio: 'Social Media Core Team Member at Kotlin User Group Pune and Community Manager at OSCode (Pune Region). Also contributes to Swift Developer Group IIT Jodhpur and the Design Team at GDGoC MIT-ADT.',
    achievements: [
      'Community Manager at OSCode (Pune Region)',
      'Community Volunteer at Swift Developer Group — IIT Jodhpur',
      'Design Team at GDGoC MIT-ADT • Ex-Club Secretary at MLSC MIT-ADT',
    ],
    interests: ['Community Management', 'Visual Design', 'Cloud Computing'],
  },
  {
    id: 'samruddhi-lavale',
    name: 'Samruddhi Lavale',
    role: 'Social Media Team Member',
    department: 'Social Media',
    photo: '/assets/team/samruddhi-lavale.jpg',
    photoPosition: 'object-center',
    bio: 'Social Media Team Member at Kotlin User Group Pune. Recently joined the community to collaborate on visual storytelling, event outreach, and digital engagement across Pune’s developer ecosystem.',
    interests: ['Visual Storytelling', 'Community Outreach', 'Digital Media'],
  },
  {
    id: 'om-kodilkar',
    name: 'Om Kodilkar',
    role: 'Social Media Core Member',
    department: 'Social Media',
    photo: '/assets/team/om-kodilkar.jpg',
    photoPosition: 'object-center',
    bio: 'Social Media Core Member at Kotlin User Group Pune and Shadowing Programmer at AWS Student Builder Group, IIT Jodhpur. Selected Campus Ambassador for DSCI’s CSIC 2.0 and Team Lead for Eurogrip Torq Challenge 4.0.',
    achievements: [
      'Team Lead — Eurogrip Torq Challenge 4.0 (Tread-Wear Design Concept)',
      'Campus Ambassador — DSCI’s CSIC 2.0 (1 of 273 Selected)',
      'Shadowing Programmer at AWS SBG, IIT Jodhpur',
    ],
    interests: ['Community Outreach', 'Cloud & AWS', 'Design Concepts'],
  },
  {
    id: 'pranav-awate',
    name: 'Pranav Awate',
    role: 'Social Media Team Member',
    department: 'Social Media',
    photo: '/assets/team/pranav-awate.png',
    photoPosition: 'object-center',
    bio: 'Social Media Team Member at Kotlin User Group Pune and AI/ML Engineering student at Siddhant College of Engineering. Also serves as Technical Team Lead at AWS Student Builder Group (SCOE).',
    achievements: [
      'Technical Team Lead — AWS Student Builder Group at Siddhant College of Engineering',
      'AI/ML Engineering Undergraduate (Siddhant College of Engineering ’29)',
    ],
    interests: ['AI/ML Engineering', 'Cloud & AWS', 'Developer Outreach'],
  },

  // 6. Assistive Core Team Members
  {
    id: 'manaswi-mahurkar',
    name: 'Manaswi Mahurkar',
    role: 'Assistive Core Team Member',
    department: 'Assistive Core Team',
    photo: '/assets/team/manaswi-mahurkar.jpg',
    photoPosition: 'object-center',
    bio: 'Assistive Core Team Member at Kotlin User Group Pune and Computer Engineering undergraduate at Savitribai Phule Pune University (’28). Supports team operations and community initiatives while exploring full-stack development and intellectual property rights in tech.',
    achievements: [
      'Computer Engineering Undergraduate — Savitribai Phule Pune University (’28)',
      'IP Exposure at AM Legal Associates (Tech, Branding & IPR)',
    ],
    interests: ['Full-Stack Dev', 'JavaScript', 'Community Operations'],
  },
  {
    id: 'kirti-chormale',
    name: 'Kirti Chormale',
    role: 'Assistive Core Team Member',
    department: 'Assistive Core Team',
    photo: '/assets/team/kirti-chormale.jpg',
    photoPosition: 'object-center',
    bio: 'Assistive Core Team Member at Kotlin User Group Pune and Technical Team Member at AWS Student Builder Group. Passionate about learning through hands-on project contributions, NSCO, and active developer community engagement.',
    achievements: [
      'Technical Team Member at AWS Student Builder Group',
      'Participated in NSCO & Contributed to Two Projects',
      'Active Developer Community & Networking Participant',
    ],
    interests: ['AWS & Cloud', 'Project Building', 'Developer Communities'],
  },
  {
    id: 'mansi-tanna',
    name: 'Mansi Tanna',
    role: 'Assistive Core Team Member',
    department: 'Assistive Core Team',
    photo: '/assets/team/mansi-tanna.jpg',
    photoPosition: 'object-center',
    bio: 'Assistive Core Team Member at Kotlin User Group Pune and Senior Software Engineer at Wurth IT India. Mobile developer with 5+ years of experience building Android and iOS applications using Kotlin, Java, Swift, and SwiftUI.',
    achievements: [
      'Senior Software Engineer at Wurth IT India (Kotlin, Swift, Android & iOS)',
      'Speaker at droidcon India 2026 (Bengaluru)',
      'Ex-Software Engineer at Brainvire Infotech • Ex-Mobile Developer at Simform',
    ],
    interests: ['Kotlin & Android', 'Swift & iOS', 'Mobile Architecture'],
  },
  {
    id: 'parth-mangire',
    name: 'Parth Mangire',
    role: 'Assistive Core Team Member',
    department: 'Assistive Core Team',
    photo: '/assets/team/parth-mangire.jpg',
    photoPosition: 'object-center',
    bio: 'Assistive Core Team Member at Kotlin User Group Pune and Computer Engineering student at Dr. D. Y. Patil Institute of Technology, Pimpri. Full-stack developer focused on AI/ML and scalable web applications.',
    achievements: [
      'Web Developer at Google Developer Groups | DIT Pimpri',
      'Full Stack Developer Intern at TRONSOFTECH PVT. LTD. (MongoDB & Node.js)',
      'Designer at Association of Computer Engineering Students (ACES)',
    ],
    interests: ['Full-Stack Dev', 'AI/ML', 'Product Design'],
  },
  {
    id: 'manvi-mittal',
    name: 'Manvi Mittal',
    role: 'Assistive Core Team Member',
    department: 'Assistive Core Team',
    photo: '/assets/team/manvi-mittal.jpg',
    photoPosition: 'object-center',
    bio: 'Assistive Core Team Member at Kotlin User Group Pune. Recently joined the community to support team operations, event execution, and collaborative developer initiatives across Pune.',
    interests: ['Community Operations', 'Event Support', 'Kotlin Ecosystem'],
  },
];
