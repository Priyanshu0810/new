const Attendance = require('../models/Attendance');
const Student = require('../models/Student');
const User = require('../models/User');

// Mark attendance (Class Teacher only)
exports.markAttendance = async (req, res) => {
    try {
        const { date, records } = req.body;
        
        // Get teacher's class
        const teacher = await User.findById(req.user.userId);
        if (!teacher || teacher.role !== 'class_teacher') {
            return res.status(403).json({ message: 'Only Class Teachers can mark attendance' });
        }

        const classAssigned = teacher.classAssigned;

        // Upsert attendance for that date and class
        const attendance = await Attendance.findOneAndUpdate(
            { date: new Date(date), classAssigned },
            { records },
            { new: true, upsert: true }
        );

        res.status(200).json({ message: 'Attendance marked successfully', attendance });
    } catch (error) {
        console.error('Error marking attendance:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get attendance for a specific date (Class Teacher)
exports.getAttendance = async (req, res) => {
    try {
        const { date } = req.query;
        
        const teacher = await User.findById(req.user.userId);
        if (!teacher || teacher.role !== 'class_teacher') {
            return res.status(403).json({ message: 'Access denied' });
        }

        const attendance = await Attendance.findOne({ 
            date: new Date(date), 
            classAssigned: teacher.classAssigned 
        }).populate('records.studentId', 'name rollNumber');

        res.status(200).json(attendance || { records: [] });
    } catch (error) {
        console.error('Error fetching attendance:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get own attendance (Student)
exports.getOwnAttendance = async (req, res) => {
    try {
        // Find the student profile linked to this user
        const student = await Student.findOne({ userId: req.user.userId });
        if (!student) {
            return res.status(404).json({ message: 'Student profile not found' });
        }

        // Find all attendance records for this student's class where they are present
        const attendances = await Attendance.find({ classAssigned: student.classAssigned });
        
        let totalDays = attendances.length;
        let presentDays = 0;

        const detailedRecords = [];

        attendances.forEach(att => {
            const record = att.records.find(r => r.studentId.toString() === student._id.toString());
            if (record) {
                detailedRecords.push({ date: att.date, status: record.status });
                if (record.status === 'Present' || record.status === 'Late') {
                    presentDays++;
                }
            }
        });

        const percentage = totalDays === 0 ? 0 : Math.round((presentDays / totalDays) * 100);

        res.status(200).json({
            totalDays,
            presentDays,
            percentage,
            records: detailedRecords
        });
    } catch (error) {
        console.error('Error fetching own attendance:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
