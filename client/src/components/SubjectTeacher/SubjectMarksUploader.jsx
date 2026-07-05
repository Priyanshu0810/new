import { useState, useEffect } from 'react';
import axios from 'axios';

const SubjectMarksUploader = () => {
    const [students, setStudents] = useState([]);
    const [examName, setExamName] = useState('');
    const [subject, setSubject] = useState('');
    const [classAssigned, setClassAssigned] = useState('');
    const [marks, setMarks] = useState({});
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const fetchStudents = async () => {
        if (!classAssigned) return;
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            // Mocking a fetch all students and filtering, normally we'd have a specific endpoint
            const studentsRes = await axios.get('http://localhost:5000/api/students', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const filtered = studentsRes.data.filter(s => s.classAssigned === classAssigned);
            setStudents(filtered);
            
            const initialMarks = {};
            filtered.forEach(s => initialMarks[s._id] = '');
            setMarks(initialMarks);
        } catch (error) {
            console.error('Error fetching students', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        setMessage('');
        try {
            const token = localStorage.getItem('token');
            const records = Object.keys(marks).map(studentId => ({
                studentId,
                score: Number(marks[studentId])
            }));

            await axios.post('http://localhost:5000/api/results/upload', {
                examName,
                classAssigned,
                subject,
                marks: records
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMessage('Marks uploaded successfully as Draft!');
        } catch (error) {
            setMessage('Error uploading marks');
        }
    };

    return (
        <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Upload Subject Marks</h2>
            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Exam Name</label>
                    <input type="text" value={examName} onChange={e => setExamName(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm border p-2" placeholder="e.g. Midterm 2026" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Class</label>
                    <input type="text" value={classAssigned} onChange={e => setClassAssigned(e.target.value)} onBlur={fetchStudents} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm border p-2" placeholder="e.g. 8A" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Subject</label>
                    <input type="text" value={subject} onChange={e => setSubject(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm border p-2" placeholder="e.g. Mathematics" />
                </div>
            </div>

            {message && <div className="mb-4 p-3 rounded bg-blue-100 text-blue-800">{message}</div>}

            {students.length > 0 && (
                <div className="mb-6">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Roll No</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Score (out of 100)</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {students.map(student => (
                                <tr key={student._id}>
                                    <td className="px-6 py-4 text-sm text-gray-500">{student.rollNumber}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{student.name}</td>
                                    <td className="px-6 py-4">
                                        <input 
                                            type="number" 
                                            min="0" max="100"
                                            value={marks[student._id] || ''}
                                            onChange={(e) => setMarks(prev => ({ ...prev, [student._id]: e.target.value }))}
                                            className="block w-32 border-gray-300 rounded-md shadow-sm border p-1"
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="mt-4 flex justify-end">
                        <button onClick={handleSave} className="bg-indigo-600 text-white px-4 py-2 rounded shadow hover:bg-indigo-700">Upload Draft</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SubjectMarksUploader;
