import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
    const [admissionsOpen, setAdmissionsOpen] = useState(false);
    const [showAdmissionForm, setShowAdmissionForm] = useState(false);

    // Mock checking if admissions are open (in reality, fetch from /api/admissions/status)
    useEffect(() => {
        // Simulating fetch
        setTimeout(() => setAdmissionsOpen(true), 500);
    }, []);

    const handleAdmissionSubmit = (e) => {
        e.preventDefault();
        alert('Admission form submitted to Admin panel!');
        setShowAdmissionForm(false);
    };

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">
            {/* Navbar */}
            <nav className="bg-indigo-600 text-white p-4 sticky top-0 z-50 shadow-md">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="text-2xl font-bold tracking-wider">MERN School</div>
                    <div className="hidden md:flex space-x-6">
                        <a href="#about" className="hover:text-indigo-200 transition">About</a>
                        <a href="#academics" className="hover:text-indigo-200 transition">Academics</a>
                        <a href="#gallery" className="hover:text-indigo-200 transition">Gallery</a>
                        <a href="#contact" className="hover:text-indigo-200 transition">Contact</a>
                    </div>
                    <div>
                        <Link to="/login" className="bg-white text-indigo-600 px-4 py-2 rounded-full font-semibold hover:bg-indigo-50 transition shadow">
                            Portal Login
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative bg-indigo-50 py-20 lg:py-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
                    <h1 className="text-5xl md:text-7xl font-extrabold text-indigo-900 mb-6 drop-shadow-sm">
                        Empowering the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Next Generation</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mb-10">
                        A modern, progressive learning environment designed to help students discover their potential and excel in a rapidly changing world.
                    </p>
                    {admissionsOpen ? (
                        <button 
                            onClick={() => setShowAdmissionForm(true)}
                            className="bg-indigo-600 text-white text-lg px-8 py-4 rounded-full font-bold shadow-lg hover:bg-indigo-700 hover:scale-105 transform transition duration-300 ease-in-out"
                        >
                            Apply for Admission
                        </button>
                    ) : (
                        <div className="bg-red-100 text-red-700 px-6 py-3 rounded-full font-semibold border border-red-200">
                            Admissions Currently Closed
                        </div>
                    )}
                </div>
                {/* Decorative background elements */}
                <div className="absolute top-0 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                <div className="absolute top-0 right-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
            </section>

            {/* About Section */}
            <section id="about" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">About Our School</h2>
                    <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                        Founded with a vision to redefine education, MERN School integrates technology with traditional values. 
                        Our state-of-the-art facilities and dedicated faculty ensure that every student receives a holistic education.
                    </p>
                </div>
            </section>

            {/* Admission Modal */}
            {showAdmissionForm && (
                <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                    <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={() => setShowAdmissionForm(false)}></div>
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                <div className="sm:flex sm:items-start">
                                    <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                                        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4" id="modal-title">
                                            Admission Application Form
                                        </h3>
                                        <form onSubmit={handleAdmissionSubmit} className="space-y-4">
                                            <input required type="text" placeholder="Student Full Name" className="w-full border-gray-300 rounded-md p-2 border focus:ring-indigo-500 focus:border-indigo-500" />
                                            <input required type="text" placeholder="Parent/Guardian Name" className="w-full border-gray-300 rounded-md p-2 border focus:ring-indigo-500 focus:border-indigo-500" />
                                            <input required type="email" placeholder="Email Address" className="w-full border-gray-300 rounded-md p-2 border focus:ring-indigo-500 focus:border-indigo-500" />
                                            <input required type="tel" placeholder="Phone Number" className="w-full border-gray-300 rounded-md p-2 border focus:ring-indigo-500 focus:border-indigo-500" />
                                            <select required className="w-full border-gray-300 rounded-md p-2 border focus:ring-indigo-500 focus:border-indigo-500">
                                                <option value="">Select Target Class</option>
                                                <option value="1">Class 1</option>
                                                <option value="8A">Class 8A</option>
                                                <option value="10">Class 10</option>
                                            </select>
                                            <input required type="text" placeholder="Government ID (e.g. SSN/Aadhar)" className="w-full border-gray-300 rounded-md p-2 border focus:ring-indigo-500 focus:border-indigo-500" />
                                            
                                            <div className="mt-5 sm:mt-6 sm:flex sm:flex-row-reverse">
                                                <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm">
                                                    Submit Application
                                                </button>
                                                <button type="button" onClick={() => setShowAdmissionForm(false)} className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
                                                    Cancel
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-8 text-center">
                <p>&copy; 2026 MERN School System. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Landing;
