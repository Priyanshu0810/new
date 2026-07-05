const Result = require('../models/Result');
const User = require('../models/User');
const Student = require('../models/Student');

// Subject teacher uploads marks (Creates/updates Draft)
exports.uploadMarks = async (req, res) => {
    try {
        const { examName, classAssigned, subject, marks } = req.body;
        
        const teacher = await User.findById(req.user.userId);
        if (!teacher || teacher.role !== 'subject_teacher') {
            return res.status(403).json({ message: 'Only Subject Teachers can upload marks' });
        }

        const result = await Result.findOneAndUpdate(
            { examName, classAssigned, subject },
            { marks, status: 'Draft' }, // Always draft when subject teacher uploads
            { new: true, upsert: true }
        );

        res.status(200).json({ message: 'Marks uploaded successfully as Draft', result });
    } catch (error) {
        console.error('Error uploading marks:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Class teacher views all drafts and publishes
exports.publishResult = async (req, res) => {
    try {
        const { examName } = req.body;
        
        const teacher = await User.findById(req.user.userId);
        if (!teacher || teacher.role !== 'class_teacher') {
            return res.status(403).json({ message: 'Only Class Teachers can publish results' });
        }

        // Update all subject results for this class and exam to Published
        const updated = await Result.updateMany(
            { examName, classAssigned: teacher.classAssigned },
            { status: 'Published' }
        );

        res.status(200).json({ message: `Successfully published ${updated.modifiedCount} subject results for ${teacher.classAssigned}` });
    } catch (error) {
        console.error('Error publishing results:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Student views own results
exports.getOwnResults = async (req, res) => {
    try {
        const student = await Student.findOne({ userId: req.user.userId });
        if (!student) {
            return res.status(404).json({ message: 'Student profile not found' });
        }

        // Only get published results for their class
        const results = await Result.find({ 
            classAssigned: student.classAssigned,
            status: 'Published'
        });

        const myResults = {};
        
        results.forEach(r => {
            const record = r.marks.find(m => m.studentId.toString() === student._id.toString());
            if (record) {
                if (!myResults[r.examName]) {
                    myResults[r.examName] = [];
                }
                myResults[r.examName].push({
                    subject: r.subject,
                    score: record.score
                });
            }
        });

        res.status(200).json(myResults);
    } catch (error) {
        console.error('Error fetching results:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
