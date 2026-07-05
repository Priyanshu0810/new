const Homework = require('../models/Homework');
const User = require('../models/User');
const Student = require('../models/Student');

// Subject Teacher creates homework
exports.createHomework = async (req, res) => {
    try {
        const { title, description, classAssigned, subject, dueDate } = req.body;
        
        const teacher = await User.findById(req.user.userId);
        if (!teacher || teacher.role !== 'subject_teacher') {
            return res.status(403).json({ message: 'Only subject teachers can create homework' });
        }

        const homework = new Homework({
            title,
            description,
            classAssigned,
            subject,
            dueDate,
            status: 'Draft',
            createdBy: teacher._id
        });

        await homework.save();
        res.status(201).json({ message: 'Homework created as Draft. Awaiting Class Teacher approval.', homework });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// Class Teacher views pending homework
exports.getPendingHomework = async (req, res) => {
    try {
        const teacher = await User.findById(req.user.userId);
        if (!teacher || teacher.role !== 'class_teacher') {
            return res.status(403).json({ message: 'Access denied' });
        }

        const homeworks = await Homework.find({ classAssigned: teacher.classAssigned, status: 'Draft' });
        res.status(200).json(homeworks);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// Class Teacher publishes homework
exports.publishHomework = async (req, res) => {
    try {
        const teacher = await User.findById(req.user.userId);
        if (!teacher || teacher.role !== 'class_teacher') {
            return res.status(403).json({ message: 'Access denied' });
        }

        const homework = await Homework.findOneAndUpdate(
            { _id: req.params.id, classAssigned: teacher.classAssigned },
            { status: 'Published' },
            { new: true }
        );

        if (!homework) return res.status(404).json({ message: 'Homework not found' });
        res.status(200).json({ message: 'Homework published', homework });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// Students view their published homework
exports.getStudentHomework = async (req, res) => {
    try {
        const student = await Student.findOne({ userId: req.user.userId });
        if (!student) return res.status(404).json({ message: 'Student profile not found' });

        const homeworks = await Homework.find({ classAssigned: student.classAssigned, status: 'Published' })
                                        .sort({ dueDate: 1 });
        res.status(200).json(homeworks);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
