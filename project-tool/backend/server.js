import 'dotenv/config';
import express from 'express';
import http from 'http';
import cors from 'cors';
import morgan from 'morgan';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/users.routes.js';
import projectRoutes from './routes/projects.routes.js';
import taskRoutes from './routes/tasks.routes.js';
import setupSockets from './sockets/notifications.js';
import { Server as SocketIOServer } from 'socket.io';

const app = express();
app.use(express.json({ limit: '2mb' }));
app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api', taskRoutes);

app.get('/', (_req, res) => res.send('Project Tool API ✅'));

const httpServer = http.createServer(app);
const io = new SocketIOServer(httpServer, { cors: { origin: process.env.CLIENT_ORIGIN, methods: ['GET','POST'] } });
setupSockets(io);

const port = process.env.PORT || 4000;
connectDB().then(() => {
  httpServer.listen(port, () => console.log(`API running on :${port}`));
});
