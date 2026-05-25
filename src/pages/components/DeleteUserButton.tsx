import { useState } from 'react';

interface Props {
    userId: number;
    userName: string;
    onDeleted: () => void; // callback to refresh table after delete
}

export default function DeleteUserButton({ userId, userName, onDeleted }: Props) {

    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        setLoading(true);

        const formData = new FormData();
        formData.append('user_id', String(userId));

        try {
            const response = await fetch('http://localhost/delete_user.php', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (data.success) {
                setShowModal(false);
                onDeleted(); // refresh the table
            } else {
                alert("Error: " + data.error);
            }
        } catch (err) {
            alert("Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Delete Button */}
            <button
                onClick={() => setShowModal(true)}
                className="px-2.5 py-1 text-xs rounded-lg border border-red-100 text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
            >
                Delete
            </button>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">

                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/40"
                        onClick={() => setShowModal(false)}
                    />

                    {/* Modal Card */}
                    <div className="relative bg-white rounded-xl border border-gray-200 w-full max-w-sm mx-4 overflow-hidden z-10">

                        {/* Modal Header */}
                        <div className="px-6 py-4 border-b border-gray-100">
                            <h2 className="text-sm font-semibold text-gray-800">Delete User</h2>
                            <p className="text-xs text-gray-400 mt-0.5">This action cannot be undone.</p>
                        </div>

                        {/* Modal Body */}
                        <div className="px-6 py-5">
                            <p className="text-sm text-gray-600">
                                Are you sure you want to delete <span className="font-semibold text-gray-800">{userName}</span>?
                            </p>
                        </div>

                        {/* Modal Footer */}
                        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-2">
                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                                className="px-4 py-2 text-xs font-medium rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={loading}
                                className="px-4 py-2 text-xs font-medium rounded-lg bg-red-500 text-white hover:bg-red-600 transition disabled:opacity-50"
                            >
                                {loading ? "Deleting..." : "Yes, Delete"}
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </>
    );
}