import { PrismaClient, Role, OrderStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // ============
  // Create Admin User
  // ============
  const adminPassword = await bcrypt.hash('admin123', 10);
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@creamod3d.com' },
    update: {},
    create: {
      email: 'admin@creamod3d.com',
      name: 'Admin CreaMod3D',
      password: adminPassword,
      roles: [Role.ADMIN],
    },
  });
  console.log('Created admin user:', adminUser.email);

  // ============
  // Create Regular User
  // ============
  const userPassword = await bcrypt.hash('user123', 10);
  const regularUser = await prisma.user.upsert({
    where: { email: 'user@creamod3d.com' },
    update: {},
    create: {
      email: 'user@creamod3d.com',
      name: 'Utilisateur Standard',
      password: userPassword,
      roles: [Role.USER],
    },
  });
  console.log('Created regular user:', regularUser.email);

  // ============
  // Create Sample Models
  // ============
  const models = [
    {
      name: 'Modèle 3D - Chaise Moderne',
      description: 'Une chaise moderne pour votre salon.',
      price: 29.99,
      category: 'Mobilier',
      tags: ['chaise', 'moderne', 'salon'],
      images: ['/models/chair.jpg'],
      fileUrl: '/models/chair.glb',
      creatorId: regularUser.id,
    },
    {
      name: 'Modèle 3D - Table Basse',
      description: 'Une table basse élégante.',
      price: 49.99,
      category: 'Mobilier',
      tags: ['table', 'basse', 'moderne'],
      images: ['/models/table.jpg'],
      fileUrl: '/models/table.glb',
      creatorId: regularUser.id,
    },
    {
      name: 'Modèle 3D - Lampe Design',
      description: 'Une lampe design pour votre intérieur.',
      price: 19.99,
      category: 'Décoration',
      tags: ['lampe', 'design', 'intérieur'],
      images: ['/models/lamp.jpg'],
      fileUrl: '/models/lamp.glb',
      creatorId: regularUser.id,
    },
  ];

  for (const model of models) {
    const createdModel = await prisma.model.upsert({
      where: { name: model.name },
      update: {},
      create: model,
    });
    console.log('Created model:', createdModel.name);
  }

  // ============
  // Create Sample Orders
  // ============
  const order = await prisma.order.upsert({
    where: { id: 'sample-order-1' },
    update: {},
    create: {
      userId: regularUser.id,
      items: JSON.stringify([
        { modelId: 'sample-model-1', quantity: 2, price: 29.99 },
        { modelId: 'sample-model-2', quantity: 1, price: 49.99 },
      ]),
      total: 29.99 * 2 + 49.99,
      status: OrderStatus.PAID,
    },
  });
  console.log('Created order:', order.id);

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
