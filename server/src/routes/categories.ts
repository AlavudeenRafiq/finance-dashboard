import { Router, Request, Response } from 'express';
import * as repo from '../repositories/categories';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.json(repo.listCategories());
});

router.post('/', (req: Request, res: Response) => {
  const { name, color } = req.body as { name?: string; color?: string };
  if (!name) return res.status(400).json({ error: 'name is required' });
  try {
    res.status(201).json(repo.createCategory(name, color ?? '#6366f1'));
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    res.status(400).json({ error: msg });
  }
});

router.put('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { name, color } = req.body as { name?: string; color?: string };
  if (!name) return res.status(400).json({ error: 'name is required' });
  const ok = repo.updateCategory(id, name, color ?? '#6366f1');
  if (!ok) return res.status(404).json({ error: 'Not found' });
  res.json(repo.getCategoryById(id));
});

router.delete('/:id', (req: Request, res: Response) => {
  const ok = repo.deleteCategory(Number(req.params.id));
  if (!ok) return res.status(404).json({ error: 'Not found' });
  res.status(204).send();
});

export default router;
