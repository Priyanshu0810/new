import { useState, useEffect } from 'react';
import axios from 'axios';

const HomeworkView = () => {
    const [homework, setHomework] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHomework = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:5000/api/homework/me', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setHomework(response.data);
            } catch (error) {
                console.error('Failed to fetch homework');
            } finally {
                setLoading(false);
            }
        };

        fetchHomework();
    }, []);

    if (loading) return <div>Loading homework...</div>;

    return (
        <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-4 py-5 sm:px-6 bg-blue-50 border-b border-blue-100 flex items-center">
                <h3 className="text-lg leading-6 font-medium text-blue-900">My Homework</h3>
            </div>
            <ul className="divide-y divide-gray-200">
                {homework.length === 0 ? (
                    <li className="p-4 text-center text-gray-500">No homework assigned!</li>
                ) : (
                    homework.map(hw => (
                        <li key={hw._id} className="p-4 hover:bg-gray-50 transition">
                            <div className="flex justify-between items-baseline mb-2">
                                <h4 className="text-md font-bold text-gray-900">{hw.title}</h4>
                                <span className="text-sm font-semibold text-red-500">
                                    Due: {new Date(hw.dueDate).toLocaleDateString()}
                                </span>
                            </div>
                            <div className="text-xs font-semibold text-indigo-600 mb-2 uppercase">{hw.subject}</div>
                            <p className="text-sm text-gray-700 whitespace-pre-wrap">{hw.description}</p>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
};

export default HomeworkView;
