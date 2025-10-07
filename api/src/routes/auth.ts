import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const router = Router();

const ACCESS_EXPIRES = '15m';
const REFRESH_EXPIRES = '7d';

router.post('/signup', async (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password || !name) return res.status(400).send({ error: 'missing fields' });
  const existing = await prisma.user.findUnique({ where: { email }});
  if (existing) return res.status(400).send({ error: 'email already used' });
  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email, password: hashed, name }
  });
  res.json({ id: user.id, email: user.email, name: user.name });
});

router.post('/signin', async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email }});
  if (!user) return res.status(401).send({ error: 'invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).send({ error: 'invalid credentials' });

  const access = jwt.sign({ uid: user.id }, process.env.JWT_ACCESS_SECRET || 'secret', { expiresIn: ACCESS_EXPIRES });
  const refresh = jwt.sign({ uid: user.id }, process.env.JWT_REFRESH_SECRET || 'rsecret', { expiresIn: REFRESH_EXPIRES });

  // save refresh token
  await prisma.refreshToken.create({ data: { token: refresh, userId: user.id, expiresAt: new Date(Date.now() + 7*24*3600*1000) }});

  res.cookie('jid', refresh, { httpOnly: true, path: '/api/auth/refresh' });
  res.json({ access, user: { id: user.id, name: user.name, email: user.email }});
});

export default router;
