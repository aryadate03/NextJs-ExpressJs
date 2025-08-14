'use client';
import { useState } from 'react';

export default function ExpenseTable({ items, onDelete, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [edit, setEdit] = useState({});

  function startEdit(item){
    setEditingId(item.id);
    setEdit({ amount: item.amount, category: item.category, date: item.date, description: item.description || '' });
  }

  function cancel(){ setEditingId(null); setEdit({}); }

  function save(e){
    e.preventDefault();
    onUpdate(editingId, { ...edit, amount: Number(edit.amount) });
    cancel();
  }

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-3">Expenses</h2>
      <table className="table">
        <thead>
          <tr className="text-left">
            <th className="p-2">Date</th>
            <th className="p-2">Category</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Description</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id} className="border-t">
              {editingId === item.id ? (
                <>
                  <td className="p-2">
                    <input className="input" type="date" value={edit.date} onChange={e=>setEdit(prev=>({...prev, date: e.target.value}))}/>
                  </td>
                  <td className="p-2">
                    <select className="input" value={edit.category} onChange={e=>setEdit(prev=>({...prev, category: e.target.value}))}>
                      <option>Food</option>
                      <option>Transport</option>
                      <option>Shopping</option>
                      <option>Bills</option>
                      <option>Rent</option>
                      <option>Other</option>
                    </select>
                  </td>
                  <td className="p-2">
                    <input className="input" type="number" value={edit.amount} onChange={e=>setEdit(prev=>({...prev, amount: e.target.value}))}/>
                  </td>
                  <td className="p-2">
                    <input className="input" value={edit.description} onChange={e=>setEdit(prev=>({...prev, description: e.target.value}))}/>
                  </td>
                  <td className="p-2 space-x-2">
                    <button className="btn bg-gray-100" onClick={save}>Save</button>
                    <button className="btn" onClick={cancel}>Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td className="p-2">{item.date}</td>
                  <td className="p-2"><span className="badge">{item.category}</span></td>
                  <td className="p-2 font-medium">₹{item.amount.toFixed(2)}</td>
                  <td className="p-2">{item.description || '-'}</td>
                  <td className="p-2 space-x-2">
                    <button className="btn bg-gray-100" onClick={()=>startEdit(item)}>Edit</button>
                    <button className="btn" onClick={()=>onDelete(item.id)}>Delete</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {items.length === 0 && <p className="text-sm text-gray-500 mt-3">No expenses yet.</p>}
    </div>
  );
}
