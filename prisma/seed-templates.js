const { PrismaClient } = require('@prisma/client');
// We'll import the mock templates directly using require if it's CJS
// but src/lib/cv-templates.ts is TS.
// Let's just hardcode a couple of templates or read the file as text and parse if needed.
// Actually, let's just make a simple JS version of the templates for seeding.

const mockTemplates = [
    {
        id: 'tech-modern',
        name: 'Tech Professional',
        category: 'Technology',
        description: 'Perfect for software engineers, developers, and IT professionals',
        layout: 'modern',
        colors: { primary: '#2563EB', secondary: '#1E40AF', accent: '#3B82F6' },
        features: ['Skills highlighting', 'Project showcase', 'Certification section', 'GitHub integration'],
        targetAudience: ['Software Engineers', 'Web Developers', 'Data Scientists', 'IT Professionals']
    },
    {
        id: 'business-executive',
        name: 'Business Executive',
        category: 'Business',
        description: 'Ideal for C-suite executives, managers, and business leaders',
        layout: 'classic',
        colors: { primary: '#1F2937', secondary: '#374151', accent: '#6B7280' },
        features: ['Executive summary', 'Leadership highlights', 'ROI metrics', 'Strategic achievements'],
        targetAudience: ['CEOs', 'CFOs', 'Directors', 'VPs', 'General Managers']
    },
    {
        id: 'creative-designer',
        name: 'Creative Designer',
        category: 'Creative',
        description: 'Showcase your creative portfolio and design expertise',
        layout: 'creative',
        colors: { primary: '#EC4899', secondary: '#DB2777', accent: '#F472B6' },
        features: ['Portfolio showcase', 'Design process', 'Creative achievements', 'Visual impact'],
        targetAudience: ['Graphic Designers', 'UX/UI Designers', 'Creative Directors', 'Art Directors']
    },
    {
        id: 'modern',
        name: 'Modern Professional',
        category: 'Technology',
        description: 'A clean and modern layout for any professional',
        layout: 'modern',
        colors: { primary: '#2563EB', secondary: '#1E40AF', accent: '#3B82F6' },
        features: ['Clean design', 'ATS-friendly', 'Highly readable'],
        targetAudience: ['All Professionals']
    },
    {
        id: 'classic',
        name: 'Classic Professional',
        category: 'Business',
        description: 'A timeless and formal layout',
        layout: 'classic',
        colors: { primary: '#1F2937', secondary: '#374151', accent: '#6B7280' },
        features: ['Formal layout', 'Professional typography', 'Structured sections'],
        targetAudience: ['Executives', 'Managers']
    },
    {
        id: 'creative',
        name: 'Creative Portfolio',
        category: 'Creative',
        description: 'A bold and artistic layout',
        layout: 'creative',
        colors: { primary: '#EC4899', secondary: '#DB2777', accent: '#F472B6' },
        features: ['Visual impact', 'Portfolio focus', 'Modern aesthetics'],
        targetAudience: ['Artists', 'Designers']
    }
];

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding templates...');

    for (const template of mockTemplates) {
        await prisma.template.upsert({
            where: { id: template.id },
            update: {
                name: template.name,
                category: template.category,
                description: template.description,
                layout: template.layout,
                colors: JSON.stringify(template.colors),
                features: JSON.stringify(template.features),
                targetAudience: JSON.stringify(template.targetAudience),
                isActive: true,
            },
            create: {
                id: template.id,
                name: template.name,
                category: template.category,
                description: template.description,
                layout: template.layout,
                colors: JSON.stringify(template.colors),
                features: JSON.stringify(template.features),
                targetAudience: JSON.stringify(template.targetAudience),
                isActive: true,
            },
        });
    }

    console.log('Templates seeded successfully.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
