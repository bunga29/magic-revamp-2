
'use client';

import { useState, useEffect } from 'react';

type BranchFormProps = {
    initialData?: { 
        company_id: string; 
        branch_code: string; 
        name: string;
        address?: string;
        phone?: string;
    };
    onSuccess: () => void;
    onCancel: () => void;
}

export default function BranchForm({ initialData, onSuccess, onCancel }: BranchFormProps) {
  const [form, setForm] = useState({ 
    company_id: '01', 
    branch_code: '', 
    name: '',
    address: '',
    phone: ''
  });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const isEditing = !!initialData;

  useEffect(() => {
    if (initialData) {
        setForm({
            company_id: initialData.company_id,
            branch_code: initialData.branch_code,
            name: initialData.name,
            address: initialData.address || '',
            phone: initialData.phone || ''
        });
    } else {
        setForm({ company_id: '01', branch_code: '', name: '', address: '', phone: '' });
    }
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.company_id || !form.branch_code || !form.name) return;

    setLoading(true);
    setMsg('');
    
    try {
      const url = '/api/branches';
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
      
      setMsg(`Branch ${isEditing ? 'updated' : 'saved'} successfully!`);
      if (!isEditing) {
          setForm({ ...form, branch_code: '', name: '', address: '', phone: '' });
      }
      onSuccess();
    } catch (err: any) {
      setMsg(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-lg text-gray-800">
            {isEditing ? `Edit Branch: ${initialData.branch_code}` : 'Add New Branch'}
        </h2>
        {isEditing && (
            <button onClick={onCancel} className="text-sm text-gray-500 hover:text-gray-700">Cancel Edit</button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
        <div className="lg:col-span-1">
          <label className="block text-xs font-medium mb-1 text-gray-500 uppercase">Co. ID</label>
          <input 
            className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-500 outline-none text-black disabled:bg-gray-100" 
            value={form.company_id}
            onChange={e => setForm({...form, company_id: e.target.value})}
            placeholder="01"
            disabled={isEditing} // PK
          />
        </div>
        <div className="lg:col-span-2">
          <label className="block text-xs font-medium mb-1 text-gray-500 uppercase">Branch Code</label>
          <input 
            className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-500 outline-none text-black disabled:bg-gray-100" 
            value={form.branch_code}
            onChange={e => setForm({...form, branch_code: e.target.value.toUpperCase()})}
            placeholder="HQ"
            disabled={isEditing} // PK
          />
        </div>
        <div className="lg:col-span-3">
          <label className="block text-xs font-medium mb-1 text-gray-500 uppercase">Name</label>
          <input 
            className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-500 outline-none text-black" 
            value={form.name}
            onChange={e => setForm({...form, name: e.target.value})}
            placeholder="Head Office"
          />
        </div>
         <div className="lg:col-span-2">
          <label className="block text-xs font-medium mb-1 text-gray-500 uppercase">Phone</label>
          <input 
            className="border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-500 outline-none text-black" 
            value={form.phone}
            onChange={e => setForm({...form, phone: e.target.value})}
            placeholder="021-..."
          />
        </div>
        <div className="lg:col-span-2">
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 text-white px-4 py-2 rounded font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Saving...' : (isEditing ? 'Update' : 'Add Branch')}
          </button>
        </div>
      </form>
      {msg && (
        <p className={`mt-3 text-sm ${msg.includes('Error') ? 'text-red-600' : 'text-green-600'}`}>
          {msg}
        </p>
      )}
    </div>
  );
}
