const { PrismaClient } = require('@prisma/client');

const prismaSeed = new PrismaClient();

const templates = [
    {
        id: 'tech-modern',
        name: 'Tech Professional',
        category: 'Technology',
        description: 'Perfect for software engineers, developers, and IT professionals',
        layout: 'modern',
        colors: JSON.stringify({
            primary: '#2563EB',
            secondary: '#1E40AF',
            accent: '#3B82F6'
        }),
        features: JSON.stringify(['Skills highlighting', 'Project showcase', 'Certification section', 'GitHub integration']),
        targetAudience: JSON.stringify(['Software Engineers', 'Web Developers', 'Data Scientists', 'IT Professionals']),
    },
    {
        id: 'business-executive',
        name: 'Business Executive',
        category: 'Business',
        description: 'Ideal for C-suite executives, managers, and business leaders',
        layout: 'classic',
        colors: JSON.stringify({
            primary: '#1F2937',
            secondary: '#374151',
            accent: '#6B7280'
        }),
        features: JSON.stringify(['Executive summary', 'Leadership highlights', 'ROI metrics', 'Strategic achievements']),
        targetAudience: JSON.stringify(['CEOs', 'CFOs', 'Directors', 'VPs', 'General Managers']),
    },
    {
        id: 'creative-designer',
        name: 'Creative Designer',
        category: 'Creative',
        description: 'Showcase your creative portfolio and design expertise',
        layout: 'creative',
        colors: JSON.stringify({
            primary: '#EC4899',
            secondary: '#DB2777',
            accent: '#F472B6'
        }),
        features: JSON.stringify(['Portfolio showcase', 'Design process', 'Creative achievements', 'Visual impact']),
        targetAudience: JSON.stringify(['Graphic Designers', 'UX/UI Designers', 'Creative Directors', 'Art Directors']),
    },
    {
        id: 'healthcare-professional',
        name: 'Healthcare Professional',
        category: 'Healthcare',
        description: 'Tailored for doctors, nurses, and healthcare specialists',
        layout: 'classic',
        colors: JSON.stringify({
            primary: '#059669',
            secondary: '#047857',
            accent: '#10B981'
        }),
        features: JSON.stringify(['Medical certifications', 'Clinical experience', 'Patient care metrics', 'Specializations']),
        targetAudience: JSON.stringify(['Doctors', 'Nurses', 'Healthcare Administrators', 'Medical Specialists']),
    },
    {
        id: 'education-teacher',
        name: 'Education Professional',
        category: 'Education',
        description: 'Perfect for teachers, professors, and education administrators',
        layout: 'minimal',
        colors: JSON.stringify({
            primary: '#7C3AED',
            secondary: '#6D28D9',
            accent: '#A855F7'
        }),
        features: JSON.stringify(['Teaching achievements', 'Student outcomes', 'Curriculum development', 'Educational technology']),
        targetAudience: JSON.stringify(['Teachers', 'Professors', 'School Administrators', 'Education Consultants']),
    },
    {
        id: 'sales-marketing',
        name: 'Sales & Marketing',
        category: 'Sales',
        description: 'Drive results with this results-focused template for sales and marketing professionals',
        layout: 'modern',
        colors: JSON.stringify({
            primary: '#DC2626',
            secondary: '#B91C1C',
            accent: '#EF4444'
        }),
        features: JSON.stringify(['Sales metrics', 'Campaign results', 'ROI achievements', 'Lead generation']),
        targetAudience: JSON.stringify(['Sales Managers', 'Marketing Directors', 'Business Development', 'Account Executives']),
    },
    {
        id: 'finance-analyst',
        name: 'Finance & Analytics',
        category: 'Finance',
        description: 'Perfect for financial professionals and data analysts',
        layout: 'classic',
        colors: JSON.stringify({
            primary: '#0F172A',
            secondary: '#1E293B',
            accent: '#475569'
        }),
        features: JSON.stringify(['Financial analysis', 'Data visualization', 'Risk management', 'Regulatory compliance']),
        targetAudience: JSON.stringify(['Financial Analysts', 'Data Analysts', 'Accountants', 'Risk Managers']),
    }
];

async function main() {
    console.log('Seeding templates...');
    for (const template of templates) {
        await prismaSeed.template.upsert({
            where: { id: template.id },
            update: template,
            create: template,
        });
    }
    console.log('Template seeding complete.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prismaSeed.$disconnect();
    });
