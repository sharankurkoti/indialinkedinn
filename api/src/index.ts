import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import http from 'http';
import { Server } from 'socket.io';
import authRoutes from './routes/auth';
import postsRoutes from './routes/posts';
import { io } from 'socket.io-client';

const socket = io('http://localhost:4000');
socket.emit('join', userRoomId);
socket.on('message', msg => console.log(msg));

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());

// routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postsRoutes);

// socket example
io.on('connection', socket => {
  console.log('socket connected', socket.id);
  socket.on('join', room => socket.join(room));
  socket.on('message', (payload) => {
    // emit to receiver room
    io.to(payload.room).emit('message', payload);
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`API listening on ${PORT}`);
});
