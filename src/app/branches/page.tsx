
import BranchManager from './branch-manager';

export default function BranchPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
             <h1 className="text-3xl font-bold text-gray-800">Branch Management</h1>
             <a href="/users" className="text-blue-600 hover:underline">Manage Users &rarr;</a>
        </div>
        <BranchManager />
      </div>
    </div>
  );
}
