import { useState, useEffect } from 'react';
import axios from 'axios';

const NoticeBoard = () => {
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNotices = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:5000/api/notices', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setNotices(response.data);
            } catch (error) {
                console.error('Failed to fetch notices');
            } finally {
                setLoading(false);
            }
        };

        fetchNotices();
    }, []);

    if (loading) return <div>Loading notices...</div>;

    return (
        <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-4 py-5 sm:px-6 bg-yellow-50 border-b border-yellow-100 flex items-center">
                <h3 className="text-lg leading-6 font-medium text-yellow-900">School Notice Board</h3>
            </div>
            <ul className="divide-y divide-gray-200">
                {notices.length === 0 ? (
                    <li className="p-4 text-center text-gray-500">No notices posted.</li>
                ) : (
                    notices.map(notice => (
                        <li key={notice._id} className="p-4 hover:bg-gray-50 transition">
                            <div className="flex justify-between items-baseline mb-2">
                                <h4 className="text-md font-bold text-gray-900">{notice.title}</h4>
                                <span className="text-xs text-gray-500">{new Date(notice.datePosted).toLocaleDateString()}</span>
                            </div>
                            <p className="text-sm text-gray-700 whitespace-pre-wrap">{notice.content}</p>
                            <div className="mt-2 text-xs font-semibold text-gray-400 uppercase tracking-wide">
                                Posted by {notice.authorRole.replace('_', ' ')} • To: {notice.classAssigned}
                            </div>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
};

export default NoticeBoard;
