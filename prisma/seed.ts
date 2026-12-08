import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  const alice = await prisma.user.upsert({
    where: { email: "alice@prisma.io" },
    update: {},
    create: {
      email: "alice@prisma.io",
      name: "Alice",
      role: Role.ADMIN,
      profile: {
        create: {
          biography: "Full-stack developer learning Prisma and MySQL",
        },
      },
    },
  });

  const bob = await prisma.user.upsert({
    where: { email: "bob@prisma.io" },
    update: {},
    create: {
      email: "bob@prisma.io",
      name: "Bob",
      role: Role.USER,
      profile: {
        create: {
          biography: "Frontend engineer transitioning to full-stack",
        },
      },
    },
  });

  const existingPosts = await prisma.post.count();
  if (existingPosts === 0) {
    await prisma.post.create({
      data: {
        title: "Prisma 入门与数据库建模实战",
        published: true,
        views: 120,
        likes: 15,
        author: { connect: { id: alice.id } },
        categories: {
          create: [
            { category: { connectOrCreate: { where: { name: "Prisma" }, create: { name: "Prisma" } } } },
            { category: { connectOrCreate: { where: { name: "Database" }, create: { name: "Database" } } } },
          ],
        },
        comments: [
          { author: "Bob", content: "Very helpful for frontend devs!" },
        ],
      },
    });

    await prisma.post.create({
      data: {
        title: "从前端到全栈：为什么依然要学原生 SQL",
        published: true,
        views: 85,
        likes: 9,
        author: { connect: { id: bob.id } },
        categories: {
          create: [
            { category: { connectOrCreate: { where: { name: "SQL" }, create: { name: "SQL" } } } },
            { category: { connectOrCreate: { where: { name: "Database" }, create: { name: "Database" } } } },
          ],
        },
      },
    });
  }

  await prisma.timePeriod.upsert({
    where: { year_quarter: { year: 2020, quarter: 4 } },
    update: { total: 1000 },
    create: { year: 2020, quarter: 4, total: 1000 },
  });

  console.log("Database seeded successfully.");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
