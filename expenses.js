import { Router } from 'express';
import { readJson, writeJson } from '../utils/fileDb.js';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import { fileURLToPath } from 'url';

const router = Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const expensesPath = path.resolve(__dirname, '../../data/expenses.json');

// GET /api/expenses?category=Food&from=2025-08-01&to=2025-08-31
router.get('/', async (req, res) => {
  const userId = req.user.id;
  const { category, from, to } = req.query;
  let items = await readJson(expensesPath);
  items = items.filter(e => e.userId === userId);

  if (category) items = items.filter(e => e.category.toLowerCase() === String(category).toLowerCase());
  if (from) items = items.filter(e => e.date >= from);
  if (to) items = items.filter(e => e.date <= to);

  // sort by date desc
  items.sort((a, b) => (a.date < b.date ? 1 : -1));
  res.json(items);
});

router.post('/', async (req, res) => {
  const userId = req.user.id;
  const { amount, category, date, description } = req.body;
  if (amount == null || !category || !date) return res.status(400).json({ message: 'amount, category, date are required' });
  const expenses = await readJson(expensesPath);
  const expense = { id: uuidv4(), userId, amount: Number(amount), category, date, description: description || '' };
  expenses.push(expense);
  await writeJson(expensesPath, expenses);
  res.status(201).json(expense);
});

router.put('/:id', async (req, res) => {
  const userId = req.user.id;
  const { id } = req.params;
  const { amount, category, date, description } = req.body;
  const expenses = await readJson(expensesPath);
  const idx = expenses.findIndex(e => e.id === id && e.userId === userId);
  if (idx === -1) return res.status(404).json({ message: 'Expense not found' });
  const updated = { ...expenses[idx], amount: Number(amount ?? expenses[idx].amount), category: category ?? expenses[idx].category, date: date ?? expenses[idx].date, description: description ?? expenses[idx].description };
  expenses[idx] = updated;
  await writeJson(expensesPath, expenses);
  res.json(updated);
});

router.delete('/:id', async (req, res) => {
  const userId = req.user.id;
  const { id } = req.params;
  const expenses = await readJson(expensesPath);
  const idx = expenses.findIndex(e => e.id === id && e.userId === userId);
  if (idx === -1) return res.status(404).json({ message: 'Expense not found' });
  const [removed] = expenses.splice(idx, 1);
  await writeJson(expensesPath, expenses);
  res.json(removed);
});

export default router;
