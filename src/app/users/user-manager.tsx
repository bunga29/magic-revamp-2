
'use client';

import { useState, useEffect } from 'react';
import UserForm from './user-form';

type User = {
  id_user: string;
  name: string;
  status: string;
};

export default function UserManager() {
  const [users, setUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/users');
      if (res.ok) {
        setUsers(await res.json());
      }
    } catch (err) {
      console.error('Failed to fetch users', err);
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    try {
      const res = await fetch(`/api/users?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchUsers();
      } else {
        alert('Failed to delete user');
      }
    } catch (err) {
      alert('Error deleting user');
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSuccess = () => {
    setEditingUser(null);
    fetchUsers();
  };

  return (
    <div>
        <UserForm 
            initialData={editingUser || undefined} 
            onSuccess={handleSuccess}
            onCancel={() => setEditingUser(null)}
        />

        <div className="bg-white shadow-lg rounded-xl overflow-hidden mt-8">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-gray-100 text-gray-600 text-sm uppercase tracking-wider">
                <th className="p-4 border-b font-semibold">User ID</th>
                <th className="p-4 border-b font-semibold">Name</th>
                <th className="p-4 border-b font-semibold">Status</th>
                <th className="p-4 border-b font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                  <tr><td colSpan={4} className="p-8 text-center">Loading...</td></tr>
              ) : users.length === 0 ? (
                 <tr>
                   <td colSpan={4} className="p-8 text-center text-gray-500 italic">
                     No users found.
                   </td>
                 </tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id_user} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-mono text-sm font-medium text-blue-900">{u.id_user}</td>
                    <td className="p-4 text-gray-800">{u.name}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${u.status === 'A' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {u.status === 'A' ? 'ACTIVE' : 'INACTIVE'}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                        <button 
                            onClick={() => handleEdit(u)}
                            className="text-blue-600 hover:text-blue-900 font-medium text-sm"
                        >
                            Edit
                        </button>
                        <button 
                            onClick={() => handleDelete(u.id_user)}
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
