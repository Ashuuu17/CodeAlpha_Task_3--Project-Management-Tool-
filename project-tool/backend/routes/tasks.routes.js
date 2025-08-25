import { Router } from 'express';
import Task from '../models/Task.js';
import Comment from '../models/Comment.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/:projectId/tasks', requireAuth, async (req, res) => {
  const { title, description, columnId, assignees, dueDate } = req.body;
  const task = await Task.create({ title, description, projectId: req.params.projectId, columnId, assignees: assignees || [], dueDate, createdBy: req.user.id });
  res.status(201).json(task);
});

router.get('/:projectId/tasks', requireAuth, async (req, res) => {
  const tasks = await Task.find({ projectId: req.params.projectId }).populate('assignees', 'username name avatarUrl');
  res.json(tasks);
});

router.put('/task/:taskId', requireAuth, async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.taskId, req.body, { new: true });
  res.json(task);
});

router.post('/task/:taskId/comments', requireAuth, async (req, res) => {
  const { text } = req.body;
  const comment = await Comment.create({ author: req.user.id, taskId: req.params.taskId, text });
  res.status(201).json(comment);
});

router.get('/task/:taskId/comments', requireAuth, async (req, res) => {
  const comments = await Comment.find({ taskId: req.params.taskId }).populate('author', 'username name avatarUrl');
  res.json(comments);
});

export default router;
