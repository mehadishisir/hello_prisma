import { prisma } from "./lib/prisma";

async function main() {
  // Create a new user with a post
  const user = await prisma.user.create({
    data: {
      name: "Alice",
      email: "alice2@prisma.io",
      posts: {
        create: {
          title: "Hello World",
          content: "This is my secound post!",
          published: true,
        },
      },
    },
    include: {
      posts: true,
    },
  });
  const newPosst = await prisma.post.create({
    data: {
      title: "Hello World",
      content: "This is my secound post!",
      published: true,
      authorId: user.id,
    },
  });
  console.log("Created user:", user);
  console.log("Created post:", newPosst);

  // Fetch all users with their posts
  const allUsers = await prisma.user.findMany({
    include: {
      posts: true,
    },
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });