export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HighlightItem {
  label: string;
  value: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  responsibilities: string[];
  technologies: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  shortLabel: string;
  iconKey:
    | 'code'
    | 'barChart'
    | 'layers'
    | 'database'
    | 'compass'
    | 'workflow';
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: string;
  technologies: string[];
  description: string;
  keyFeatures: string[];
  visualType: 'sports-analytics' | 'retail-etl';
  /** Populate with verified repository or live deployment URLs when ready */
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  specialization: string;
  duration: string;
  cgpa: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
}

export const portfolioData = {
  personal: {
    name: 'Rahul Dubey',
    roleTitle: 'Data Analyst | PL/SQL Developer | ETL Developer',
    footerSubtitle: 'Data Analyst | PL/SQL Developer',
    status: 'Open to Opportunities',
    email: 'rahuldubey71960@gmail.com',
    phone: '+91 7307461254',
    phoneHref: 'tel:+917307461254',
    location: 'Noida, India',
    currentCompany: 'Tech Mahindra Ltd.',
    currentPosition: 'Associate Software Engineer',
    employmentPeriod: 'November 2024 – Present',
    github: 'https://github.com/procoderahul',
    linkedin: 'https://linkedin.com/in/rahul-dubey-b87b76229',
    profileImage: '/assets/aistudio/1779714050195_d4c4024c.png',
    resumeUrl: '/assets/aistudio/RAHUL_RESUME_32d01b00.pdf',
    resumeDownloadName: 'Rahul_Dubey_Resume.pdf',
    summary:
      'Data Analyst and PL/SQL Developer skilled in Oracle PL/SQL, SQL, Python, and Power BI. Knowledge of DAX, Power Query, data modeling, and interactive dashboard development. Experienced in ETL workflows, SSIS, data transformation, query optimization, and KPI reporting. Strong analytical and problem-solving skills with a focus on delivering data-driven business insights.',
  },

  navigation: [
    {id: 'home', label: 'Home', href: '#home'},
    {id: 'about', label: 'About', href: '#about'},
    {id: 'experience', label: 'Experience', href: '#experience'},
    {id: 'skills', label: 'Skills', href: '#skills'},
    {id: 'projects', label: 'Projects', href: '#projects'},
    {id: 'education', label: 'Education', href: '#education'},
    {id: 'certifications', label: 'Certifications', href: '#certifications'},
    {id: 'contact', label: 'Contact', href: '#contact'},
  ] as NavItem[],

  hero: {
    heading: "Hi, I'm Rahul Dubey.",
    headline:
      'Turning Data Into Insights & Building Efficient Database Solutions.',
    supportingDescription:
      'Associate Software Engineer specializing in Oracle PL/SQL, SQL, ETL development, Python, Power BI and data analytics. Passionate about transforming complex data into meaningful business insights.',
  },

  about: {
    heading: 'About Me',
    paragraphs: [
      "I'm an Associate Software Engineer at Tech Mahindra Ltd., working across PL/SQL development, ETL workflows, and business intelligence. I enjoy solving complex data problems, optimizing database queries, developing efficient data pipelines, and creating interactive dashboards.",
      'My professional interests include database development, data engineering, and business analytics. I continuously work on improving my technical skills and building practical projects that solve real-world problems.',
    ],
    highlights: [
      {
        label: 'Current Role',
        value: 'Associate Software Engineer',
        detail: 'Tech Mahindra Ltd., Noida',
      },
      {
        label: 'Experience',
        value: 'Since November 2024',
        detail: 'Enterprise IT & Data Systems',
      },
      {
        label: 'Core Expertise',
        value: 'SQL, PL/SQL & ETL',
        detail: 'Query Tuning & Data Pipelines',
      },
      {
        label: 'Analytics Tools',
        value: 'Power BI & Tableau',
        detail: 'DAX, Power Query & KPI Reporting',
      },
    ] as HighlightItem[],
  },

  experience: [
    {
      id: 'tech-mahindra',
      company: 'Tech Mahindra Ltd.',
      role: 'Associate Software Engineer (PL/SQL, Power BI, Tableau & ETL)',
      location: 'Noida, India',
      duration: 'November 2024 – Present',
      responsibilities: [
        'Developed PL/SQL procedures and optimized queries for large-scale data processing.',
        'Built ETL pipelines for data collection, transformation, and integration.',
        'Automated workflows, improving efficiency and reducing manual effort.',
        'Enhanced query performance with joins, indexing, and execution tuning.',
        'Supported business reporting and analytics through data preparation, KPI tracking, and Power BI dashboard development.',
      ],
      technologies: [
        'Oracle PL/SQL',
        'SQL',
        'SSIS',
        'ETL',
        'Power BI',
        'Tableau',
      ],
    },
  ] as ExperienceItem[],

  skillCategories: [
    {
      id: 'languages',
      title: 'Programming & Query Languages',
      shortLabel: 'Languages',
      iconKey: 'code',
      description:
        'Procedural database engineering, analytical querying, and scripting.',
      skills: ['Oracle PL/SQL', 'SQL', 'Python', 'Java'],
    },
    {
      id: 'bi-visualization',
      title: 'Business Intelligence & Visualization',
      shortLabel: 'BI & Viz',
      iconKey: 'barChart',
      description:
        'Executive reporting, interactive dashboards, and spreadsheet modeling.',
      skills: ['Power BI', 'Tableau', 'Microsoft Excel', 'Google Sheets'],
    },
    {
      id: 'power-bi',
      title: 'Power BI',
      shortLabel: 'Power BI',
      iconKey: 'layers',
      description:
        'Semantic modeling, DAX calculation design, and workspace publishing.',
      skills: [
        'DAX',
        'Power Query',
        'Data Modeling',
        'Power BI Service',
        'Interactive Dashboards',
      ],
    },
    {
      id: 'databases-etl',
      title: 'Databases & ETL',
      shortLabel: 'Databases & ETL',
      iconKey: 'database',
      description:
        'Relational systems, integration packages, and automated reporting.',
      skills: [
        'Oracle Database',
        'MySQL',
        'SSIS',
        'SSRS',
        'ETL Development',
      ],
    },
    {
      id: 'business-analytics',
      title: 'Business & Analytics',
      shortLabel: 'Analytics',
      iconKey: 'compass',
      description:
        'Translating stakeholder goals into measurable KPIs and root-cause findings.',
      skills: [
        'Data Analytics',
        'Statistical Analysis',
        'KPI Development',
        'Root Cause Analysis',
        'Requirements Analysis',
      ],
    },
    {
      id: 'project-management',
      title: 'Project Management',
      shortLabel: 'Delivery',
      iconKey: 'workflow',
      description:
        'Iterative enterprise delivery across engineering and business teams.',
      skills: ['Agile Practices', 'Scrum', 'Cross-Team Collaboration'],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'sports-performance-analytics',
      title: 'Sports Performance Analytics',
      year: '2026',
      category: 'End-to-End Analytics & BI',
      technologies: ['Python', 'SQL', 'Power BI', 'Tableau'],
      description:
        'Developed an end-to-end sports performance analytics solution to analyze player career statistics, performance trends, and match contributions.',
      keyFeatures: [
        'Python scripts for data cleaning and statistical modeling.',
        'SQL schema design and analytical queries.',
        'Tableau dashboards for career patterns and match contributions.',
        'Interactive Power BI dashboards for player performance and career statistics.',
        'DAX measures and Power Query for KPI calculations and data transformation.',
      ],
      visualType: 'sports-analytics',
      liveUrl:
        'https://public.tableau.com/views/CricketAnalysisOnKohlisInternationalCareer/Summary?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link',
      liveLabel: 'Live Tableau Dashboard',
    },
    {
      id: 'retail-etl-pipeline',
      title: 'Retail ETL Pipeline',
      year: '2025',
      category: 'Data Engineering & Supply Chain ETL',
      technologies: ['ETL', 'SQL'],
      description:
        'Designed an ETL workflow for supply chain data processing, transformation, and reporting.',
      keyFeatures: [
        'Designed ETL workflows for supply chain data processing.',
        'Implemented data validation to ensure data quality.',
        'Optimized ETL workflows, reducing processing time by 30%.',
        'Designed error logging and recovery mechanisms for reliable pipeline execution.',
      ],
      visualType: 'retail-etl',
    },
  ] as ProjectItem[],

  education: {
    institution: 'Chandigarh University, Punjab',
    degree: 'Bachelor of Engineering (B.E.)',
    specialization: 'Computer Science Engineering',
    duration: '2020 – 2024',
    cgpa: '7.64',
  } as EducationItem,

  certifications: [
    {
      id: 'sql-data-analysis',
      title: 'SQL for Data Analysis',
      issuer: 'Coursera',
      year: '2025',
      description:
        'Practical skills in complex SQL queries, performance optimization, and extracting actionable insights.',
    },
    {
      id: 'aws-cloud-practitioner',
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Mentor-Led Training',
      year: '2025',
      description:
        'Understanding of AWS core services, cloud architecture, security, pricing, and billing.',
    },
  ] as CertificationItem[],

  contact: {
    heading: "Let's Connect and Build Something Meaningful.",
    description:
      "I'm always interested in connecting with professionals, exploring new opportunities, and discussing data analytics, database development, and technology.",
    /** Optional: set a form endpoint (e.g., Formspree / Web3Forms / custom backend) to switch from mailto fallback to direct submission */
    formEndpoint: '',
  },
};
