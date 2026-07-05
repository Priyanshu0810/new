import { useState, useEffect } from 'react';
import axios from 'axios';

const StudentManager = ({ role }) => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const token = localStorage.getItem('token');
                
                // Determine endpoint based on role
                const endpoint = role === 'admin' 
                    ? 'http://localhost:5000/api/students'
                    : 'http://localhost:5000/api/students/class';
                
                const response = await axios.get(endpoint, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                
                setStudents(response.data);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to fetch students');
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, [role]);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this student?')) return;
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5000/api/students/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setStudents(students.filter(s => s._id !== id));
        } catch (err) {
            alert('Failed to delete student');
        }
    };

    if (loading) return <div className="p-4 text-center">Loading students...</div>;
    if (error) return <div className="p-4 text-red-500 text-center">{error}</div>;

    return (
        <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-4 py-5 sm:px-6 bg-indigo-50 border-b border-indigo-100 flex justify-between items-center">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-indigo-900">
                        {role === 'admin' ? 'All Students' : 'My Class Students'}
                    </h3>
                    <p className="mt-1 text-sm text-indigo-700">
                        A list of all students {role === 'admin' ? 'in the school' : 'in your assigned class'}.
                    </p>
                </div>
                {role === 'admin' && (
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
                        Add Student
                    </button>
                )}
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class & Roll</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Parents</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            {role === 'admin' && (
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            )}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {students.map(student => (
                            <tr key={student._id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0 h-10 w-10">
                                            <img className="h-10 w-10 rounded-full object-cover" src={student.photo} alt="" />
                                        </div>
                                        <div className="ml-4">
                                            <div className="text-sm font-medium text-gray-900">{student.name}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-gray-900">Class: {student.classAssigned}</div>
                                    <div className="text-sm text-gray-500">Roll: {student.rollNumber}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-gray-900">{student.parentDetails?.name}</div>
                                    <div className="text-sm text-gray-500">{student.parentDetails?.phone}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                        student.feesStatus === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                    }`}>
                                        {student.feesStatus}
                                    </span>
                                    <div className="text-sm text-gray-500 mt-1">Att: {student.attendance}%</div>
                                </td>
                                {role === 'admin' && (
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                                        <button onClick={() => handleDelete(student._id)} className="text-red-600 hover:text-red-900">Delete</button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
                {students.length === 0 && (
                    <div className="text-center py-10 text-gray-500">No students found.</div>
                )}
            </div>
        </div>
    );
};

export default StudentManager;
