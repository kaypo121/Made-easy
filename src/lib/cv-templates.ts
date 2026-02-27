// Mock CV Templates Data
export interface CVTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  preview: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  layout: 'modern' | 'classic' | 'creative' | 'minimal';
  features: string[];
  targetAudience: string[];
  sampleContent: any;
}

export const mockCVTemplates: CVTemplate[] = [
  {
    id: 'tech-modern',
    name: 'Tech Professional',
    category: 'Technology',
    description: 'Perfect for software engineers, developers, and IT professionals',
    preview: '/templates/tech-modern.png',
    colors: {
      primary: '#2563EB',
      secondary: '#1E40AF',
      accent: '#3B82F6'
    },
    layout: 'modern',
    features: ['Skills highlighting', 'Project showcase', 'Certification section', 'GitHub integration'],
    targetAudience: ['Software Engineers', 'Web Developers', 'Data Scientists', 'IT Professionals'],
    sampleContent: {
      personalInfo: {
        fullName: 'Alex Thompson',
        email: 'alex.thompson@email.com',
        phone: '+1 (555) 123-4567',
        address: 'San Francisco, CA',
        jobTitle: 'Senior Full Stack Developer'
      },
      summary: 'Experienced Full Stack Developer with 8+ years building scalable web applications. Expertise in React, Node.js, and cloud technologies. Passionate about clean code, user experience, and mentoring junior developers.',
      experience: [
        {
          id: '1',
          jobTitle: 'Senior Full Stack Developer',
          company: 'TechCorp Solutions',
          startDate: '2020 - Present',
          endDate: 'Present',
          description: 'Led development of microservices architecture serving 2M+ users. Improved application performance by 40% through optimization initiatives. Mentored team of 5 junior developers and conducted 50+ code reviews.'
        },
        {
          id: '2',
          jobTitle: 'Frontend Developer',
          company: 'Digital Innovations Inc',
          startDate: '2018 - 2020',
          endDate: '2020',
          description: 'Developed responsive web applications using React and Redux. Collaborated with UX team to implement pixel-perfect designs. Reduced page load time by 35% through performance optimization.'
        }
      ],
      education: [
        {
          id: '1',
          degree: 'Bachelor of Science in Computer Science',
          institution: 'Stanford University',
          year: '2018'
        }
      ],
      skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'MongoDB', 'PostgreSQL', 'Git', 'CI/CD']
    }
  },
  {
    id: 'business-executive',
    name: 'Business Executive',
    category: 'Business',
    description: 'Ideal for C-suite executives, managers, and business leaders',
    preview: '/templates/business-executive.png',
    colors: {
      primary: '#1F2937',
      secondary: '#374151',
      accent: '#6B7280'
    },
    layout: 'classic',
    features: ['Executive summary', 'Leadership highlights', 'ROI metrics', 'Strategic achievements'],
    targetAudience: ['CEOs', 'CFOs', 'Directors', 'VPs', 'General Managers'],
    sampleContent: {
      personalInfo: {
        fullName: 'Sarah Mitchell',
        email: 'sarah.mitchell@email.com',
        phone: '+1 (555) 987-6543',
        address: 'New York, NY',
        jobTitle: 'Chief Executive Officer'
      },
      summary: 'Visionary CEO with 15+ years driving organizational transformation and revenue growth. Proven track record of scaling businesses from $50M to $500M+ revenue. Expertise in strategic planning, operational excellence, and building high-performance teams.',
      experience: [
        {
          id: '1',
          jobTitle: 'Chief Executive Officer',
          company: 'Global Tech Solutions',
          startDate: '2019 - Present',
          endDate: 'Present',
          description: 'Led company through 300% revenue growth ($50M to $200M). Spearheaded international expansion into 12 new markets. Negotiated $500M acquisition deal. Built executive team and implemented scalable operational processes.'
        },
        {
          id: '2',
          jobTitle: 'Chief Operating Officer',
          company: 'Innovation Dynamics Corp',
          startDate: '2015 - 2019',
          endDate: '2019',
          description: 'Streamlined operations resulting in 25% cost reduction while increasing efficiency by 40%. Led digital transformation initiatives saving $15M annually. Managed cross-functional teams of 500+ employees across 8 locations.'
        }
      ],
      education: [
        {
          id: '1',
          degree: 'Master of Business Administration (MBA)',
          institution: 'Harvard Business School',
          year: '2015'
        },
        {
          id: '2',
          degree: 'Bachelor of Science in Business Administration',
          institution: 'University of Pennsylvania',
          year: '2010'
        }
      ],
      skills: ['Strategic Planning', 'P&L Management', 'M&A', 'Team Leadership', 'Operational Excellence', 'Board Relations', 'Stakeholder Management', 'Change Management']
    }
  },
  {
    id: 'creative-designer',
    name: 'Creative Designer',
    category: 'Creative',
    description: 'Showcase your creative portfolio and design expertise',
    preview: '/templates/creative-designer.png',
    colors: {
      primary: '#EC4899',
      secondary: '#DB2777',
      accent: '#F472B6'
    },
    layout: 'creative',
    features: ['Portfolio showcase', 'Design process', 'Creative achievements', 'Visual impact'],
    targetAudience: ['Graphic Designers', 'UX/UI Designers', 'Creative Directors', 'Art Directors'],
    sampleContent: {
      personalInfo: {
        fullName: 'Jordan Rivera',
        email: 'jordan.rivera@email.com',
        phone: '+1 (555) 456-7890',
        address: 'Los Angeles, CA',
        jobTitle: 'Senior UX/UI Designer'
      },
      summary: 'Award-winning UX/UI Designer with 6+ years creating intuitive digital experiences. Specialized in mobile app design and user-centered design principles. Increased user engagement by 150% through data-driven design decisions.',
      experience: [
        {
          id: '1',
          jobTitle: 'Senior UX/UI Designer',
          company: 'Creative Studios Agency',
          startDate: '2021 - Present',
          endDate: 'Present',
          description: 'Led design for 20+ mobile applications with 5M+ downloads. Implemented design systems reducing development time by 30%. Won 3 design awards including Best Mobile App Design 2023. Conducted 100+ user research sessions.'
        },
        {
          id: '2',
          jobTitle: 'UX Designer',
          company: 'Digital Dreams Inc',
          startDate: '2019 - 2021',
          endDate: '2021',
          description: 'Designed responsive web applications serving 1M+ monthly users. Created wireframes, prototypes, and high-fidelity mockups. Collaborated with developers to ensure pixel-perfect implementation. Improved conversion rates by 25%.'
        }
      ],
      education: [
        {
          id: '1',
          degree: 'Bachelor of Fine Arts in Graphic Design',
          institution: 'ArtCenter College of Design',
          year: '2019'
        }
      ],
      skills: ['Figma', 'Sketch', 'Adobe Creative Suite', 'Prototyping', 'User Research', 'Design Systems', 'Interaction Design', 'Visual Design']
    }
  },
  {
    id: 'healthcare-professional',
    name: 'Healthcare Professional',
    category: 'Healthcare',
    description: 'Tailored for doctors, nurses, and healthcare specialists',
    preview: '/templates/healthcare-professional.png',
    colors: {
      primary: '#059669',
      secondary: '#047857',
      accent: '#10B981'
    },
    layout: 'classic',
    features: ['Medical certifications', 'Clinical experience', 'Patient care metrics', 'Specializations'],
    targetAudience: ['Doctors', 'Nurses', 'Healthcare Administrators', 'Medical Specialists'],
    sampleContent: {
      personalInfo: {
        fullName: 'Dr. Emily Chen',
        email: 'emily.chen@email.com',
        phone: '+1 (555) 234-5678',
        address: 'Boston, MA',
        jobTitle: 'Emergency Medicine Physician'
      },
      summary: 'Board-certified Emergency Medicine Physician with 10+ years experience in high-volume trauma centers. Expertise in emergency procedures, patient stabilization, and team leadership. Committed to evidence-based medicine and continuous learning.',
      experience: [
        {
          id: '1',
          jobTitle: 'Emergency Medicine Physician',
          company: 'Boston General Hospital',
          startDate: '2018 - Present',
          endDate: 'Present',
          description: 'Provide emergency care to 50+ patients daily in Level 1 trauma center. Lead resuscitation efforts for critical patients. Train 20+ medical residents annually. Implemented new triage system reducing wait times by 30%.'
        },
        {
          id: '2',
          jobTitle: 'Emergency Medicine Resident',
          company: 'Johns Hopkins Hospital',
          startDate: '2015 - 2018',
          endDate: '2018',
          description: 'Completed rigorous emergency medicine residency program. Gained experience in trauma care, cardiac emergencies, and pediatric emergencies. Published 5 research papers in peer-reviewed journals.'
        }
      ],
      education: [
        {
          id: '1',
          degree: 'Doctor of Medicine (MD)',
          institution: 'Harvard Medical School',
          year: '2015'
        },
        {
          id: '2',
          degree: 'Bachelor of Science in Biology',
          institution: 'MIT',
          year: '2011'
        }
      ],
      skills: ['Emergency Medicine', 'Patient Care', 'Medical Research', 'Team Leadership', 'Critical Thinking', 'Medical Software', 'Patient Education', 'Clinical Procedures']
    }
  },
  {
    id: 'education-teacher',
    name: 'Education Professional',
    category: 'Education',
    description: 'Perfect for teachers, professors, and education administrators',
    preview: '/templates/education-teacher.png',
    colors: {
      primary: '#7C3AED',
      secondary: '#6D28D9',
      accent: '#A855F7'
    },
    layout: 'minimal',
    features: ['Teaching achievements', 'Student outcomes', 'Curriculum development', 'Educational technology'],
    targetAudience: ['Teachers', 'Professors', 'School Administrators', 'Education Consultants'],
    sampleContent: {
      personalInfo: {
        fullName: 'Michael Rodriguez',
        email: 'michael.rodriguez@email.com',
        phone: '+1 (555) 345-6789',
        address: 'Chicago, IL',
        jobTitle: 'High School Principal'
      },
      summary: 'Dedicated education leader with 12+ years experience improving student outcomes and implementing innovative teaching methods. Expertise in curriculum development, teacher training, and educational technology integration. Increased graduation rates by 15% through targeted interventions.',
      experience: [
        {
          id: '1',
          jobTitle: 'High School Principal',
          company: 'Lincoln High School',
          startDate: '2020 - Present',
          endDate: 'Present',
          description: 'Lead school of 1,200 students and 80 faculty members. Implemented new curriculum increasing test scores by 20%. Secured $2M in grants for technology upgrades. Established partnerships with local businesses for internship programs.'
        },
        {
          id: '2',
          jobTitle: 'Assistant Principal',
          company: 'Roosevelt Middle School',
          startDate: '2016 - 2020',
          endDate: '2020',
          description: 'Oversaw curriculum implementation and teacher evaluations. Developed professional development programs for 40+ teachers. Improved student discipline through restorative justice practices. Increased parent engagement by 40%.'
        }
      ],
      education: [
        {
          id: '1',
          degree: 'Master of Education in Educational Leadership',
          institution: 'University of Illinois',
          year: '2016'
        },
        {
          id: '2',
          degree: 'Bachelor of Arts in Education',
          institution: 'University of Michigan',
          year: '2012'
        }
      ],
      skills: ['Educational Leadership', 'Curriculum Development', 'Teacher Training', 'Student Assessment', 'Educational Technology', 'Budget Management', 'Community Relations', 'Strategic Planning']
    }
  },
  {
    id: 'sales-marketing',
    name: 'Sales & Marketing',
    category: 'Sales',
    description: 'Drive results with this results-focused template for sales and marketing professionals',
    preview: '/templates/sales-marketing.png',
    colors: {
      primary: '#DC2626',
      secondary: '#B91C1C',
      accent: '#EF4444'
    },
    layout: 'modern',
    features: ['Sales metrics', 'Campaign results', 'ROI achievements', 'Lead generation'],
    targetAudience: ['Sales Managers', 'Marketing Directors', 'Business Development', 'Account Executives'],
    sampleContent: {
      personalInfo: {
        fullName: 'Jennifer Liu',
        email: 'jennifer.liu@email.com',
        phone: '+1 (555) 789-0123',
        address: 'Miami, FL',
        jobTitle: 'Senior Sales Manager'
      },
      summary: 'Results-driven sales leader with 9+ years exceeding revenue targets and building high-performing teams. Expertise in B2B sales, account management, and sales process optimization. Consistently ranked in top 5% of sales performers nationwide.',
      experience: [
        {
          id: '1',
          jobTitle: 'Senior Sales Manager',
          company: 'Global Tech Solutions',
          startDate: '2020 - Present',
          endDate: 'Present',
          description: 'Manage $50M sales pipeline and lead team of 15 sales representatives. Exceeded annual sales targets by 125% for 3 consecutive years. Developed new sales strategy increasing market share by 30%. Closed deals with Fortune 500 companies worth $25M+.'
        },
        {
          id: '2',
          jobTitle: 'Sales Representative',
          company: 'Innovation Dynamics Corp',
          startDate: '2017 - 2020',
          endDate: '2020',
          description: 'Consistently exceeded quarterly sales targets by 130%. Built relationships with 200+ enterprise clients. Generated $15M in new business revenue. Trained 10 new sales team members on product knowledge and sales techniques.'
        }
      ],
      education: [
        {
          id: '1',
          degree: 'Bachelor of Business Administration in Marketing',
          institution: 'University of Florida',
          year: '2017'
        }
      ],
      skills: ['B2B Sales', 'Account Management', 'Sales Strategy', 'CRM Software', 'Lead Generation', 'Negotiation', 'Team Leadership', 'Market Analysis']
    }
  },
  {
    id: 'finance-analyst',
    name: 'Finance & Analytics',
    category: 'Finance',
    description: 'Perfect for financial professionals and data analysts',
    preview: '/templates/finance-analyst.png',
    colors: {
      primary: '#0F172A',
      secondary: '#1E293B',
      accent: '#475569'
    },
    layout: 'classic',
    features: ['Financial analysis', 'Data visualization', 'Risk management', 'Regulatory compliance'],
    targetAudience: ['Financial Analysts', 'Data Analysts', 'Accountants', 'Risk Managers'],
    sampleContent: {
      personalInfo: {
        fullName: 'David Kim',
        email: 'david.kim@email.com',
        phone: '+1 (555) 567-8901',
        address: 'Seattle, WA',
        jobTitle: 'Senior Financial Analyst'
      },
      summary: 'Analytical finance professional with 7+ years experience in financial modeling, data analysis, and investment research. Expertise in Excel, SQL, and financial software. Improved forecasting accuracy by 25% through advanced statistical modeling.',
      experience: [
        {
          id: '1',
          jobTitle: 'Senior Financial Analyst',
          company: 'Pacific Northwest Financial',
          startDate: '2021 - Present',
          endDate: 'Present',
          description: 'Develop financial models for $2B investment portfolio. Analyze market trends and provide investment recommendations. Created automated reporting system reducing analysis time by 40%. Manage risk assessment for 50+ investment products.'
        },
        {
          id: '2',
          jobTitle: 'Financial Analyst',
          company: 'Regional Bank Corporation',
          startDate: '2019 - 2021',
          endDate: '2021',
          description: 'Conducted financial analysis for commercial lending division. Built forecasting models improving prediction accuracy by 30%. Analyzed credit risk for $500M loan portfolio. Created executive dashboards for senior management reporting.'
        }
      ],
      education: [
        {
          id: '1',
          degree: 'Master of Science in Finance',
          institution: 'University of Washington',
          year: '2019'
        },
        {
          id: '2',
          degree: 'Bachelor of Science in Mathematics',
          institution: 'UCLA',
          year: '2017'
        }
      ],
      skills: ['Financial Modeling', 'Data Analysis', 'Excel', 'SQL', 'Python', 'R', 'Bloomberg Terminal', 'Risk Assessment']
    }
  }
];

// Mock template categories for filtering
export const templateCategories = [
  { id: 'all', name: 'All Templates', count: mockCVTemplates.length },
  { id: 'Technology', name: 'Technology', count: 1 },
  { id: 'Business', name: 'Business', count: 1 },
  { id: 'Creative', name: 'Creative', count: 1 },
  { id: 'Healthcare', name: 'Healthcare', count: 1 },
  { id: 'Education', name: 'Education', count: 1 },
  { id: 'Sales', name: 'Sales & Marketing', count: 1 },
  { id: 'Finance', name: 'Finance', count: 1 }
];