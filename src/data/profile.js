export const profile = {
  name: 'Pavithra P',
  initials: 'PP',
  professionalTitle: 'Aspiring AI Engineer | Electronics & Communication Engineering Graduate',
  heroRole: 'Aspiring AI Engineer | Software Developer',
  careerIdentity: 'AI + Software Development',
  heroHeadline: 'Building intelligent solutions for real-world problems.',
  heroIntro:
    "I'm an Electronics and Communication Engineering graduate passionate about technology, programming, and solving real-world problems. I enjoy exploring the intersection of Artificial Intelligence and Software Engineering, turning ideas into practical solutions.",
  tagline: 'Build for a Cause. Innovate with Purpose.',
  supportingTagline: 'Curious by nature. Engineer by choice. Problem solver by passion.',
  location: 'Chennai, Tamil Nadu, India',
  email: 'mailp2pavi@gmail.com',
  // Served from public/resume.pdf
  resume: 'resume.pdf',
  // Served from public/profile.jpg (extracted from resume.pdf)
  photo: 'profile.jpg',
  socials: {
    github: { name: 'GitHub', url: 'https://github.com/pavithrap08', handle: '@pavithrap08' },
    linkedin: { name: 'LinkedIn', url: 'https://www.linkedin.com/in/pavithrap08', handle: 'pavithrap08' },
    leetcode: { name: 'LeetCode', url: 'https://leetcode.com/u/Pavi_08/', handle: 'Pavi_08' },
    gfg: {
      name: 'GeeksforGeeks',
      url: 'https://www.geeksforgeeks.org/user/user_7j9zdnv75ha/',
      handle: 'user_7j9zdnv75ha',
    },
    hackerrank: {
      name: 'HackerRank',
      url: 'https://www.hackerrank.com/profile/h22104110',
      handle: 'h22104110',
    },
    skillrack: {
      name: 'SkillRack',
      url: 'https://www.skillrack.com/faces/resume.xhtml?id=405875&key=0c2d408ae33e249a293421a49e3a26fdb0691b04',
      handle: 'pavithrap08',
    },
  },
  aboutSections: [
    {
      title: 'My Journey',
      paragraphs: [
        "I'm Pavithra, an Electronics and Communication Engineering graduate who enjoys exploring technology, learning new concepts, and solving problems through code.",
        "My journey has taken me from electronics and IoT to software development and Artificial Intelligence. Along the way, I've built a strong foundation in C++, Python, and Java, explored full-stack development, and gained hands-on industry experience at Cognizant, where I worked on AgriLink using Java Spring Boot and Angular.",
      ],
    },
    {
      title: 'What I Explore',
      paragraphs: [
        'I enjoy turning ideas into practical solutions. From developing Beyond Limits, an inclusive education platform, to exploring machine learning and IoT-based safety systems, I believe technology is most meaningful when it addresses real-world challenges.',
      ],
    },
    {
      title: 'What Drives Me',
      paragraphs: [
        "I'm currently focused on growing at the intersection of AI and Software Engineering, strengthening my fundamentals, exploring Generative AI, and continuously building things that challenge me to learn.",
      ],
    },
  ],
  traits: ['Curiosity', 'Continuous Learning', 'Problem Solving', 'Meaningful Innovation'],
}

export const achievementStats = [
  {
    label: 'Coding Problems Solved',
    target: 4500,
    suffix: '+',
    decimals: 0,
    detail: 'Across SkillRack, LeetCode, GFG & HackerRank',
  },
  {
    label: 'SkillRack Overall Rank',
    target: 50,
    prefix: '#',
    suffix: '',
    decimals: 0,
    detail: 'Handle: pavithrap08',
  },
  {
    label: 'Engineering CGPA',
    target: 8.79,
    suffix: '/10',
    decimals: 2,
    detail: 'B.E. Electronics & Communication',
  },
  {
    label: 'NPTEL Introduction to IoT',
    staticValue: 'Top 1%',
    detail: 'Elite+ Gold · 93% Score',
  },
]

export const achievements = [
  {
    group: 'Honors & Academic Recognition',
    items: [
      { title: 'ISTE Best Student Award – 2025', meta: 'Indian Society for Technical Education' },
      { title: 'NPTEL Discipline Star – Computer Science', meta: 'NPTEL Recognition' },
      { title: 'NPTEL Domain Scholar – Programming', meta: 'NPTEL Recognition' },
      { title: 'NPTEL Motivated Learner', meta: 'Consistent Academic Excellence' },
    ],
  },
  {
    group: 'Competitions & Hackathons',
    items: [
      { title: 'Winner – SheCodes', meta: 'March 2024 & March 2025' },
      {
        title: 'Second Prize – Paper Presentation (Beyond Limits)',
        meta: 'Sri Sairam Engineering College',
      },
      { title: 'Runner-up – Creative Coders', meta: 'SNS College of Engineering' },
      { title: 'Shortlisted – EUREKA 2024', meta: 'IIT Bombay' },
      { title: 'Hackathon Participant', meta: 'PEC Hacks 2.0 & Smart India Hackathon' },
    ],
  },
]

export const skills = [
  {
    group: 'Programming Languages',
    level: 'Working Knowledge',
    items: [{ name: 'C' }, { name: 'C++' }, { name: 'Python' }, { name: 'Java' }],
  },
  {
    group: 'AI & Machine Learning',
    level: 'Exploring',
    items: [
      { name: 'Machine Learning Fundamentals' },
      { name: 'Logistic Regression' },
      { name: 'Machine Learning Applications' },
      { name: 'Generative AI', note: 'Exploring' },
    ],
  },
  {
    group: 'Backend Development',
    level: 'Working Knowledge',
    items: [
      { name: 'Java Spring Boot' },
      { name: 'Spring Data JPA' },
      { name: 'REST APIs' },
      { name: 'Microservices' },
      { name: 'Hibernate / JPA' },
    ],
  },
  {
    group: 'Frontend Development',
    level: 'Working Knowledge',
    items: [
      { name: 'Angular' },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
    ],
  },
  {
    group: 'Databases',
    level: 'Working Knowledge',
    items: [{ name: 'SQL' }, { name: 'MySQL' }],
  },
  {
    group: 'IoT & Embedded Systems',
    level: 'Familiar with',
    items: [
      { name: 'Arduino IDE' },
      { name: 'ThingSpeak' },
      { name: 'Embedded Systems' },
      { name: 'Sensor Integration' },
    ],
  },
  {
    group: 'Development Tools',
    level: 'Working Knowledge',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'Jira' },
      { name: 'Thonny IDE' },
    ],
  },
]

export const experience = [
  {
    company: 'Cognizant',
    role: 'Programmer Analyst Trainee',
    type: 'Internship',
    period: 'Apr 2026 – Aug 2026 · 5 mos',
    location: 'Siruseri, Chennai · On-site',
    description:
      'Contributed to the AgriLink project, building full-stack software solutions with Java Spring Boot and Angular while collaborating in a dynamic Agile environment.',
    highlights: [
      'Developed Crop Planning and Season Management modules with RESTful APIs using Java Spring Boot, DTOs, Spring Data JPA, and layered architecture.',
      'Integrated backend microservices and SQL databases with the Angular frontend.',
      'Engaged in collaborative problem-solving, Git workflows, and Agile development practices.',
    ],
    skills: ['Java', 'Spring Boot', 'Angular', 'Microservices', 'REST APIs', 'SQL', 'Git', 'Agile'],
  },
  {
    company: 'Infosys Springboard',
    role: 'Java Developer',
    type: 'Internship',
    period: 'Feb 2026 – Apr 2026 · 3 mos',
    location: 'Remote',
    description:
      'Developed an automation-based regression testing framework utilizing Java, Spring Boot, and JPA.',
    highlights: [
      'Replaced manual testing processes to enhance efficiency and scalability.',
      'Implemented parallel execution and REST API integration to streamline testing workflows.',
      'Created reporting dashboards to provide insights into testing performance.',
    ],
    skills: ['Java', 'Spring Boot', 'JPA', 'REST APIs'],
  },
  {
    company: 'Voltech Group',
    role: 'Engineer Intern',
    type: 'Internship',
    period: 'May 2025 – Jun 2025 · 2 mos',
    location: 'Greater Chennai Area · On-site',
    description:
      'Studied float-cum-boost charger operation and designed an embedded gas detection system using an MQ-2 sensor integrated with a microcontroller for real-time monitoring and alerts.',
    highlights: [],
    skills: ['Sensors', 'Arduino', 'Embedded Systems'],
  },
  {
    company: 'Bharat Sanchar Nigam Limited (BSNL)',
    role: 'Telecom & Data Network Intern',
    type: 'Internship',
    period: 'Jun 2024',
    location: 'Chennai, Tamil Nadu, India · On-site',
    description:
      'Gained practical knowledge of telecommunication and data networking during a 2-week internship at Bharat Sanchar Nigam Limited (BSNL), with exposure to PSTN, BTS, and other networking devices.',
    highlights: [],
    skills: ['Telecommunications', 'Computer Networking'],
  },
]

export const education = [
  {
    institution: 'R.M.D. Engineering College',
    degree: 'Bachelor of Engineering',
    field: 'Electronics and Communication Engineering',
    period: 'October 2022 – March 2026',
    metrics: ['CGPA: 8.79 / 10'],
  },
  {
    institution: 'Kalaimagal Matriculation Higher Secondary School',
    degree: 'Higher Secondary & Secondary Education',
    field: 'State Board',
    period: 'June 2008 – May 2022',
    metrics: ['HSC: 537 / 600', 'SSLC: 450 / 500'],
  },
]

export const certifications = [
  {
    provider: 'NPTEL',
    items: [
      {
        title: 'Introduction to Internet of Things',
        badge: 'Elite+ Gold · 93% · Top 1%',
        url: '',
      },
      { title: 'Introduction to Machine Learning', badge: '', url: '' },
      { title: 'Programming in Modern C++', badge: '', url: '' },
      { title: 'Database Management System', badge: '', url: '' },
      { title: 'The Joy of Computing Using Python', badge: '', url: '' },
    ],
  },
  {
    provider: 'Infosys Springboard',
    items: [
      { title: 'IoT Foundation Certification', badge: '', url: '' },
      { title: 'Python Foundation Certification', badge: '', url: '' },
    ],
  },
  {
    provider: 'Coursera',
    items: [
      {
        title: 'Google Technical Support Fundamentals',
        badge: '',
        url: 'https://www.coursera.org/account/accomplishments/verify/OR5QGW1J4JR0',
      },
      { title: 'Introduction to Automotive Embedded Systems', badge: '', url: '' },
    ],
  },
  {
    provider: 'IBM',
    items: [
      {
        title: 'Python for Data Science, AI & Development',
        badge: '',
        url: 'https://www.coursera.org/account/accomplishments/verify/LBQYO3TSLM0A',
      },
    ],
  },
]
