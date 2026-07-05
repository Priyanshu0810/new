import { useState, useEffect } from 'react';
import axios from 'axios';

const AttendanceTracker = () => {
    const [students, setStudents] = useState([]);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendance, setAttendance] = useState({});
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchData();
    }, [date]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            
            // Fetch students in this class
            const studentsRes = await axios.get('http://localhost:5000/api/students/class', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setStudents(studentsRes.data);

            // Fetch existing attendance for the date
            const attendanceRes = await axios.get(`http://localhost:5000/api/attendance?date=${date}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            const existingRecords = {};
            if (attendanceRes.data && attendanceRes.data.records) {
                attendanceRes.data.records.forEach(r => {
                    // depending on populate, studentId might be an object or string
                    const id = typeof r.studentId === 'object' ? r.studentId._id : r.studentId;
                    existingRecords[id] = r.status;
                });
            }

            // Initialize state: if no record, default to Present
            const newState = {};
            studentsRes.data.forEach(s => {
                newState[s._id] = existingRecords[s._id] || 'Present';
            });
            setAttendance(newState);

        } catch (error) {
            console.error('Error fetching attendance data', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = (studentId, status) => {
        setAttendance(prev => ({ ...prev, [studentId]: status }));
    };

    const handleSave = async () => {
        setMessage('');
        try {
            const token = localStorage.getItem('token');
            const records = Object.keys(attendance).map(studentId => ({
                studentId,
                status: attendance[studentId]
            }));

            await axios.post('http://localhost:5000/api/attendance', { date, records }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMessage('Attendance saved successfully!');
        } catch (error) {
            setMessage('Error saving attendance');
        }
    };

    if (loading && students.length === 0) return <div className="p-4 text-center">Loading...</div>;

    return (
        <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Daily Attendance</h2>
            
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Select Date</label>
                    <input 
                        type="date" 
                        value={date} 
                        onChange={e => setDate(e.target.value)}
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border"
                    />
                </div>
                <button 
                    onClick={handleSave}
                    className="bg-indigo-600 text-white px-4 py-2 rounded shadow hover:bg-indigo-700 transition"
                >
                    Save Attendance
                </button>
            </div>

            {message && <div className="mb-4 p-3 rounded bg-green-100 text-green-800">{message}</div>}

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Roll No</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {students.map(student => (
                            <tr key={student._id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.rollNumber}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{student.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    <select
                                        value={attendance[student._id] || 'Present'}
                                        onChange={(e) => handleStatusChange(student._id, e.target.value)}
                                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border"
                                    >
                                        <option value="Present">Present</option>
                                        <option value="Absent">Absent</option>
                                        <option value="Late">Late</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AttendanceTracker;
