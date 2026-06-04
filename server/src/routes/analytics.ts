import { Router, Request, Response } from 'express';
import * as repo from '../repositories/analytics';

const router = Router();

const requireMonth = (req: Request, res: Response): string | null => {
  const month = req.query.month as string | undefined;
  if (!month || !/^\d{4}-\d{2}$/.test(month)) {
    res.status(400).json({ error: 'month query param required (YYYY-MM)' });
    return null;
  }
  return month;
};

router.get('/spending-by-category', (req: Request, res: Response) => {
  const month = requireMonth(req, res);
  if (!month) return;
  res.json(repo.spendingByCategory(month));
});

router.get('/budget-vs-actual', (req: Request, res: Response) => {
  const month = requireMonth(req, res);
  if (!month) return;
  res.json(repo.budgetVsActual(month));
});

router.get('/summary', (req: Request, res: Response) => {
  const month = requireMonth(req, res);
  if (!month) return;
  res.json(repo.monthlySummary(month));
});

export default router;
