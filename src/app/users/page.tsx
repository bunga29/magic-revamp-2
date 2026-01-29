
import UserManager from './user-manager';

export default function UserPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden p-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800 border-b pb-4">User Management</h1>
        <UserManager />
      </div>
    </div>
  );
}
