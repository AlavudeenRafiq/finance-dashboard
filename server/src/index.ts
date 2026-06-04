import express from 'express';
import cors from 'cors';
import categoriesRouter from './routes/categories';
import transactionsRouter from './routes/transactions';
import budgetsRouter from './routes/budgets';
import analyticsRouter from './routes/analytics';

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(cors());
app.use(express.json());

app.use('/api/categories',   categoriesRouter);
app.use('/api/transactions', transactionsRouter);
app.use('/api/budgets',      budgetsRouter);
app.use('/api/analytics',    analyticsRouter);

app.listen(PORT, () => {
  console.log(`Finance API listening on http://localhost:${PORT}`);
});
