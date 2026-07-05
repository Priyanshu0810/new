const Student = require('../models/Student');

// Admin only: Add a new student
exports.createStudent = async (req, res) => {
    try {
        const { userId, name, classAssigned, rollNumber, photo, parentDetails, attendance, feesStatus } = req.body;
        
        const newStudent = new Student({
            userId,
            name,
            classAssigned,
            rollNumber,
            photo,
            parentDetails,
            attendance,
            feesStatus
        });

        await newStudent.save();
        res.status(201).json({ message: 'Student created successfully', student: newStudent });
    } catch (error) {
        console.error('Error creating student:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Admin only: Get all students
exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find().populate('userId', 'email');
        res.status(200).json(students);
    } catch (error) {
        console.error('Error fetching students:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Admin only: Update a student
exports.updateStudent = async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json({ message: 'Student updated successfully', student: updatedStudent });
    } catch (error) {
        console.error('Error updating student:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Admin only: Delete a student
exports.deleteStudent = async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);
        if (!deletedStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json({ message: 'Student deleted successfully' });
    } catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Student only: View own profile
exports.getOwnProfile = async (req, res) => {
    try {
        // req.user.userId is from the authMiddleware
        const student = await Student.findOne({ userId: req.user.userId }).populate('userId', 'email');
        if (!student) {
            return res.status(404).json({ message: 'Student profile not found' });
        }
        res.status(200).json(student);
    } catch (error) {
        console.error('Error fetching student profile:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Class Teacher only: View assigned class students
exports.getClassStudents = async (req, res) => {
    try {
        // Assume class teacher's classAssigned is stored in req.user (which means we need to fetch it or include it in JWT)
        // Alternatively, since we don't have it in JWT, let's fetch the User object to get classAssigned
        const User = require('../models/User');
        const teacher = await User.findById(req.user.userId);
        
        if (!teacher || teacher.role !== 'class_teacher') {
            return res.status(403).json({ message: 'Access denied: Class Teacher only' });
        }

        const students = await Student.find({ classAssigned: teacher.classAssigned });
        res.status(200).json(students);
    } catch (error) {
        console.error('Error fetching class students:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
