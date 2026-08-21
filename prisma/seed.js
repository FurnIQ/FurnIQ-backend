const prisma = require('./client');

const furnitureTypes = [
  {
    name: 'Wardrobe',
    validMaterials: ['Mahogany', 'MDF', 'Plywood', 'Melamine'],
    minWidth: 60, maxWidth: 250,
    minHeight: 150, maxHeight: 240,
    minDepth: 45, maxDepth: 65,
  },
  {
    name: 'Full Wall Wardrobe',
    validMaterials: ['Mahogany', 'MDF', 'Plywood', 'Melamine'],
    minWidth: 200, maxWidth: 400,
    minHeight: 220, maxHeight: 280,
    minDepth: 55, maxDepth: 65,
  },
  {
    name: 'TV Console',
    validMaterials: ['MDF', 'Plywood', 'Melamine', 'Glass'],
    minWidth: 100, maxWidth: 220,
    minHeight: 40, maxHeight: 65,
    minDepth: 35, maxDepth: 50,
  },
  {
    name: 'Bookshelf',
    validMaterials: ['Mahogany', 'MDF', 'Plywood'],
    minWidth: 60, maxWidth: 150,
    minHeight: 120, maxHeight: 210,
    minDepth: 25, maxDepth: 40,
  },
  {
    name: 'Kitchen Cabinet',
    validMaterials: ['MDF', 'Plywood', 'Melamine', 'Formica'],
    minWidth: 60, maxWidth: 350,
    minHeight: 70, maxHeight: 220,
    minDepth: 35, maxDepth: 60,
  },
  {
    name: 'Office Desk',
    validMaterials: ['MDF', 'Plywood', 'Melamine', 'Glass'],
    minWidth: 100, maxWidth: 180,
    minHeight: 70, maxHeight: 80,
    minDepth: 50, maxDepth: 80,
  },
];

async function main() {
  for (const type of furnitureTypes) {
    await prisma.furnitureType.upsert({
      where: { name: type.name },
      update: type,
      create: type,
    });
  }
  console.log(`Seeded ${furnitureTypes.length} furniture types`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });