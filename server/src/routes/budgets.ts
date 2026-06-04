import { Router, Request, Response } from 'express';
import * as repo from '../repositories/budgets';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  const month = req.query.month as string | undefined;
  if (!month) return res.status(400).json({ error: 'month query param required (YYYY-MM)' });
  res.json(repo.listBudgets(month));
});

router.post('/', (req: Request, res: Response) => {
  const { category_id, month, amount } = req.body as {
    category_id?: number;
    month?: string;
    amount?: number;
  };
  if (!category_id || !month || amount == null) {
    return res.status(400).json({ error: 'category_id, month, and amount are required' });
  }
  if (!/^\d{4}-\d{2}$/.test(month)) {
    return res.status(400).json({ error: 'month must be YYYY-MM' });
  }
  try {
    res.status(201).json(repo.upsertBudget(category_id, month, amount));
  } catch (e: unknown) {
    res.status(400).json({ error: e instanceof Error ? e.message : String(e) });
  }
});

router.delete('/:id', (req: Request, res: Response) => {
  const ok = repo.deleteBudget(Number(req.params.id));
  if (!ok) return res.status(404).json({ error: 'Not found' });
  res.status(204).send();
});

export default router;
