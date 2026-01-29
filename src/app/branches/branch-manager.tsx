
'use client';

import { useState, useEffect } from 'react';
import BranchForm from './branch-form';

type Branch = {
  company_id: string;
  branch_code: string;
  name: string;
  address?: string;
  phone?: string;
};

export default function BranchManager() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchBranches = async () => {
    try {
      const res = await fetch('/api/branches');
      if (res.ok) {
        setBranches(await res.json());
      }
    } catch (err) {
      console.error('Failed to fetch branches', err);
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  const handleDelete = async (company_id: string, branch_code: string) => {
    if (!confirm('Are you sure you want to delete this branch?')) return;
    
    try {
      const res = await fetch(`/api/branches?company_id=${company_id}&branch_code=${branch_code}`, { method: 'DELETE' });
      if (res.ok) {
        fetchBranches();
      } else {
        alert('Failed to delete branch');
      }
    } catch (err) {
      alert('Error deleting branch');
    }
  };

  const handleEdit = (branch: Branch) => {
    setEditingBranch(branch);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSuccess = () => {
    setEditingBranch(null);
    fetchBranches();
  };

  return (
    <div>
        <BranchForm 
            initialData={editingBranch || undefined} 
            onSuccess={handleSuccess}
            onCancel={() => setEditingBranch(null)}
        />

        <div className="bg-white shadow-lg rounded-xl overflow-hidden mt-8">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-gray-100 text-gray-600 text-xs uppercase tracking-wider">
                <th className="p-4 border-b font-semibold w-16">Co.</th>
                <th className="p-4 border-b font-semibold w-24">Code</th>
                <th className="p-4 border-b font-semibold">Name</th>
                 <th className="p-4 border-b font-semibold">Phone</th>
                 <th className="p-4 border-b font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                  <tr><td colSpan={5} className="p-8 text-center">Loading...</td></tr>
              ) : branches.length === 0 ? (
                 <tr>
                   <td colSpan={5} className="p-8 text-center text-gray-500 italic">
                     No branches found.
                   </td>
                 </tr>
              ) : (
                branches.map((b) => (
                  <tr key={`${b.company_id}-${b.branch_code}`} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 text-gray-500 text-sm">{b.company_id}</td>
                    <td className="p-4 font-mono text-sm font-bold text-blue-900">{b.branch_code}</td>
                    <td className="p-4 text-gray-800 font-medium">{b.name}</td>
                    <td className="p-4 text-gray-600 text-sm">{b.phone || '-'}</td>
                    <td className="p-4 text-right space-x-2">
                        <button 
                            onClick={() => handleEdit(b)}
                            className="text-blue-600 hover:text-blue-900 font-medium text-sm"
                        >
                            Edit
                        </button>
                        <button 
                            onClick={() => handleDelete(b.company_id, b.branch_code)}
                            className="text-red-600 hover:text-red-900 font-medium text-sm"
                        >
                            Delete
                        </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
    </div>
  );
}
