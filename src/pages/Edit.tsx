import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { useState } from 'react';

export default function Edit(){
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const user = location.state;

    const [name, setName] = useState(user?.name ?? "");
    const [email, setEmail] = useState(user?.email ?? "");
    const [status, setStatus] = useState(user?.status ?? "");
    const [date, setDate] = useState(user?.date ?? "");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append('user_id', String(id));
        formData.append('name', name);
        formData.append('email', email);
        formData.append('status', status);
        formData.append('date', date);

        try {
            const response = await fetch('http://localhost/edit_user.php', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (data.success) {
                alert("User updated successfully!");
                navigate("/");
            } else {
                alert("Error: " + data.error);
            }
        } catch (err) {
            alert("Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return(
        <>
            {/* Main Container */}
            <div className="w-full min-h-screen flex flex-col justify-start items-center bg-gray-200">
                {/* Simple Header */}
                <div className="w-full flex flex-col justify-start items-center bg-blue-500">
                    <div className="container text-white flex flex-row justify-between items-center p-4">
                        <span className="font-bold cursor-pointer" onClick={() => {navigate("/")}}>Header</span>
                        <button className='px-4 py-2 rounded-xl bg-white text-black'>Add User</button>
                    </div>
                </div>

                <div className="container mt-16">
                    <div className="w-full overflow-x-auto">
                        <form onSubmit={handleSubmit}>
                        {/* <form action="POST"> */}
                            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden max-w-lg mx-auto">

                                {/* Form Header */}
                                <div className="px-6 py-4 border-b border-gray-100">
                                    <h2 className="text-sm font-semibold text-gray-800">Add New User</h2>
                                    <p className="text-xs text-gray-400 mt-0.5">Fill in the details below to add a new user.</p>
                                </div>

                                {/* Form Body */}
                                <div className="px-6 py-5 flex flex-col gap-4">

                                    {/* Name */}
                                    <div className="flex flex-col gap-1">
                                        <label className="text-xs font-medium text-gray-600">Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="e.g. John Doe"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 text-gray-800 placeholder-gray-300 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition"
                                        />
                                    </div>

                                    {/* Email */}
                                    <div className="flex flex-col gap-1">
                                        <label className="text-xs font-medium text-gray-600">Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={email}
                                            placeholder="e.g. johndoe@example.com"
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 text-gray-800 placeholder-gray-300 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition"
                                        />
                                    </div>

                                    {/* Status */}
                                    <div className="flex flex-col gap-1">
                                        <label className="text-xs font-medium text-gray-600">Status</label>
                                        <select
                                            name="status"
                                            value={status}
                                            onChange={(e) => setStatus(e.target.value)}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 text-gray-800 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition bg-white"
                                        >
                                            <option value="" disabled selected>Select a status</option>
                                            <option value="pending">Pending</option>
                                            <option value="accepted">Accepted</option>
                                            <option value="rejected">Rejected</option>
                                        </select>
                                    </div>

                                    {/* Date */}
                                    <div className="flex flex-col gap-1">
                                        <label className="text-xs font-medium text-gray-600">Date</label>
                                        <input
                                            type="date"
                                            name="date"
                                            value={date}
                                            onChange={(e) => setDate(e.target.value)}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 text-gray-800 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition"
                                        />
                                    </div>

                                </div>

                                {/* Form Footer */}
                                <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {navigate(-1)}}
                                        className="px-4 py-2 text-xs font-medium rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="px-4 py-2 text-xs font-medium rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition disabled:opacity-50"
                                    >
                                        {loading ? "Saving..." : "Update User"}
                                    </button>
                                </div>

                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}