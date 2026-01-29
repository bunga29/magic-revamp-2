
'use client';

import { useState, useEffect } from 'react';

type UserFormProps = {
    initialData?: { id_user: string; name: string; status?: string };
    onSuccess: () => void;
    onCancel: () => void;
}

export default function UserForm({ initialData, onSuccess, onCancel }: UserFormProps) {
  const [form, setForm] = useState({ id_user: '', name: '', status: 'A' });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const isEditing = !!initialData;

  useEffect(() => {
      if (initialData) {
          setForm({ 
            id_user: initialData.id_user, 
            name: initialData.name, 
            status: initialData.status || 'A' 
          });
      } else {
          setForm({ id_user: '', name: '', status: 'A' });
      }
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.id_user || !form.name) return;

    setLoading(true);
    setMsg('');
    
    try {
      const url = '/api/users';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Save failed');
      }
      
      setMsg(`User ${isEditing ? 'updated' : 'saved'} successfully!`);
      if (!isEditing) {
          // Clear form only on create
          setForm({ id_user: '', name: '', status: 'A' });
      }
      onSuccess();
    } catch (err: any) {
      setMsg(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 p-6 rounded-lg mb-8 border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-lg text-gray-800">
            {isEditing ? `Edit User: ${initialData.id_user}` : 'Add New User'}
        </h2>
        {isEditing && (
            <button onClick={onCancel} className="text-sm text-gray-500 hover:text-gray-700">Cancel Edit</button>
        )}
      </div>
      
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium mb-1 text-gray-600">User ID</label>
          <input 
            className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-500 outline-none text-black disabled:bg-gray-200" 
            value={form.id_user}
            onChange={e => setForm({...form, id_user: e.target.value.toUpperCase()})}
            placeholder="e.g. USER01"
            disabled={isEditing} // PK cannot be changed
          />
        </div>
        <div className="flex-[2] w-full">
          <label className="block text-sm font-medium mb-1 text-gray-600">Name</label>
          <input 
            className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-500 outline-none text-black" 
            value={form.name}
            onChange={e => setForm({...form, name: e.target.value})}
            placeholder="e.g. John Doe"
          />
        </div>
        <div className="w-32">
             <label className="block text-sm font-medium mb-1 text-gray-600">Status</label>
             <select 
                className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-500 outline-none text-black"
                value={form.status}
                onChange={e => setForm({...form, status: e.target.value})}
             >
                 <option value="A">Active</option>
                 <option value="I">Inactive</option>
             </select>
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors whitespace-nowrap"
        >
          {loading ? 'Saving...' : (isEditing ? 'Update User' : 'Save User')}
        </button>
      </form>
      {msg && (
        <p className={`mt-3 text-sm ${msg.includes('Error') ? 'text-red-600' : 'text-green-600'}`}>
          {msg}
        </p>
      )}
    </div>
  );
}
