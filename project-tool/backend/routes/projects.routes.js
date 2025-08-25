import { Router } from 'express';
import Project from '../models/Project.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/', requireAuth, async (req, res) => {
  const { title, description, members } = req.body;
  const project = await Project.create({ title, description, members: members || [], createdBy: req.user.id, columns: [{ id: 'todo', title: 'To Do', order: 0 }, { id: 'inprogress', title: 'In Progress', order: 1 }, { id: 'done', title: 'Done', order: 2 }] });
  res.status(201).json(project);
});

router.get('/:id', requireAuth, async (req, res) => {
  const project = await Project.findById(req.params.id).populate('members', 'username name avatarUrl');
  if (!project) return res.status(404).json({ message: 'Not found' });
  res.json(project);
});

router.put('/:id', requireAuth, async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(project);
});

// optional: list projects (very simple)
router.get('/', requireAuth, async (req, res) => {
  const projects = await Project.find({ members: req.user.id }).limit(50);
  res.json(projects);
});

export default router;
