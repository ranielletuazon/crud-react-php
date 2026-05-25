import { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom"

// Components
import DeleteUserButton from './components/DeleteUserButton';

interface User {
  user_id: number;
  name: string;
  email: string;
  status: string;
  date: string;
}

export default function Home() {

  const navigate = useNavigate();

  const [userData, setUserData] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    console.log(userData  );
  }, [userData]) 

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost/get_users.php');

      if (!response.ok) {
        throw new Error('Failed to load users');
      }

      const data = await response.json();

      if (data.error) {               // catch PHP-side errors
        throw new Error(data.error);
      }

      setUserData(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Main Container */}
      <div className="w-full min-h-screen flex flex-col justify-start items-center bg-gray-200">
        {/* Simple Header */}
        <div className="w-full flex flex-col justify-start items-center bg-blue-500">
          <div className="container text-white flex flex-row justify-between items-center p-4">
            <span className="font-bold ">Header</span>
            <button className='px-4 py-2 rounded-xl bg-white text-black' onClick={() => {navigate("/add-users")}}>Add User</button>
          </div>
        </div>
        <div className="container mt-16">
          <div className="w-full overflow-x-auto">
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider w-16">ID</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                {userData.map(userData => 
                <>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <span className="font-mono text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">#00{userData.user_id}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-medium">{userData.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-500">{userData.email}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700 uppercase">{userData.status}</span>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{userData.date}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => navigate(`/edit/${userData.user_id}`, { state: userData })}
                            className="px-2.5 py-1 text-xs rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                          >
                            Edit
                          </button>
                          <DeleteUserButton
                              userId={userData.user_id}
                              userName={userData.name}
                              onDeleted={fetchUsers}
                          />
                        </div>
                      </td>
                    </tr>
                  </tbody>
                  </>
                )}
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
