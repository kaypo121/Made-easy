import { PrismaClient } from '@prisma/client';
import { mockCVTemplates } from '../src/lib/cv-templates';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding templates...');

    for (const template of mockCVTemplates) {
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
