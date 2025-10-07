import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
const router = Router();

// get posts
router.get('/', async (req, res) => {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
    include: { author: { select: { id: true, name: true, headline: true, profile: true } } },
    take: 20
  });
  res.json(posts);
});

// create post (simple)
router.post('/', async (req, res) => {
  const { authorId, content } = req.body;
  if (!authorId || !content) return res.status(400).send({ error: 'missing fields' });
  const p = await prisma.post.create({ data: { authorId, content }});
  res.json(p);
});

export default router;
