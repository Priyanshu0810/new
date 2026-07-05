import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentProfile from '../components/StudentProfile';
import StudentManager from '../components/StudentManager';
import AttendanceTracker from '../components/ClassTeacher/AttendanceTracker';

const Dashboard = ({ role }) => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    const [activeTab, setActiveTab] = useState('students');

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const token = localStorage.getItem('token');

        if (!storedUser || !token) {
            navigate('/');
            return;
        }

        const parsedUser = JSON.parse(storedUser);
        
        // Basic role check
        if (parsedUser.role !== role) {
            navigate('/');
            return;
        }

        setUser(parsedUser);
    }, [navigate, role]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <h1 className="text-xl font-bold text-indigo-600 capitalize">{role} Dashboard</h1>
                            {role === 'class_teacher' && (
                                <div className="ml-10 flex items-baseline space-x-4">
                                    <button onClick={() => setActiveTab('students')} className={`px-3 py-2 rounded-md text-sm font-medium ${activeTab === 'students' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:text-gray-900'}`}>Students</button>
                                    <button onClick={() => setActiveTab('attendance')} className={`px-3 py-2 rounded-md text-sm font-medium ${activeTab === 'attendance' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:text-gray-900'}`}>Attendance</button>
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-600 font-medium">Hello, {user.name}</span>
                            <button
                                onClick={handleLogout}
                                className="px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    {role === 'student' && <StudentProfile />}
                    {role === 'admin' && <StudentManager role={role} />}
                    {role === 'class_teacher' && activeTab === 'students' && <StudentManager role={role} />}
                    {role === 'class_teacher' && activeTab === 'attendance' && <AttendanceTracker />}
                    
                    {role === 'subject_teacher' && (
                        <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 flex flex-col items-center justify-center bg-white">
                            <h2 className="text-2xl font-semibold text-gray-800">Welcome to your dashboard</h2>
                            <p className="mt-2 text-gray-500">You are logged in as a {role.replace('_', ' ')}.</p>
                            
                            {user.classAssigned && (
                                <p className="mt-4 text-indigo-600 font-medium bg-indigo-50 px-4 py-2 rounded-full">
                                    Assigned Class: {user.classAssigned}
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
