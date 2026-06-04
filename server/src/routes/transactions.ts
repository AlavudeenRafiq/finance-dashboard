import { Router, Request, Response } from 'express';
import * as repo from '../repositories/transactions';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  const month = req.query.month as string | undefined;
  const limit = req.query.limit ? Number(req.query.limit) : undefined;
  res.json(repo.listTransactions(month, limit));
});

router.post('/', (req: Request, res: Response) => {
  const { date, description, amount, type, category_id } = req.body as {
    date?: string;
    description?: string;
    amount?: number;
    type?: string;
    category_id?: number | null;
  };
  if (!date || !description || amount == null || !type) {
    return res.status(400).json({ error: 'date, description, amount, and type are required' });
  }
  if (type !== 'expense' && type !== 'income') {
    return res.status(400).json({ error: "type must be 'expense' or 'income'" });
  }
  try {
    const tx = repo.createTransaction(date, description, amount, type, category_id ?? null);
    res.status(201).json(tx);
  } catch (e: unknown) {
    res.status(400).json({ error: e instanceof Error ? e.message : String(e) });
  }
});

router.put('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { date, description, amount, type, category_id } = req.body as {
    date?: string;
    description?: string;
    amount?: number;
    type?: string;
    category_id?: number | null;
  };
  if (!date || !description || amount == null || !type) {
    return res.status(400).json({ error: 'date, description, amount, and type are required' });
  }
  if (type !== 'expense' && type !== 'income') {
    return res.status(400).json({ error: "type must be 'expense' or 'income'" });
  }
  const ok = repo.updateTransaction(id, date, description, amount, type, category_id ?? null);
  if (!ok) return res.status(404).json({ error: 'Not found' });
  res.json(repo.getTransactionById(id));
});

router.delete('/:id', (req: Request, res: Response) => {
  const ok = repo.deleteTransaction(Number(req.params.id));
  if (!ok) return res.status(404).json({ error: 'Not found' });
  res.status(204).send();
});

export default router;
