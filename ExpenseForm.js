'use client';
import { useState } from 'react';

export default function ExpenseForm({ onCreate }) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0,10));
  const [description, setDescription] = useState('');

  function submit(e){
    e.preventDefault();
    onCreate({ amount: Number(amount), category, date, description });
    setAmount('');
    setDescription('');
  }

  return (
    <form onSubmit={submit} className="card space-y-3">
      <h2 className="text-lg font-semibold">Add Expense</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div>
          <label className="label">Amount</label>
          <input className="input" type="number" min="0" step="0.01" value={amount} onChange={e=>setAmount(e.target.value)} required />
        </div>
        <div>
          <label className="label">Category</label>
          <select className="input" value={category} onChange={e=>setCategory(e.target.value)}>
            <option>Food</option>
            <option>Transport</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Rent</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="label">Date</label>
          <input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)} required />
        </div>
        <div>
          <label className="label">Description</label>
          <input className="input" value={description} onChange={e=>setDescription(e.target.value)} placeholder="(optional)" />
        </div>
      </div>
      <button className="btn bg-gray-100" type="submit">Add</button>
    </form>
  );
}
