const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    date: {
        type: Date,
        required: true,
    },
    classAssigned: {
        type: String,
        required: true,
    },
    records: [{
        studentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Student',
            required: true,
        },
        status: {
            type: String,
            enum: ['Present', 'Absent', 'Late'],
            required: true,
        }
    }]
}, { timestamps: true });

// Ensure one attendance record per class per date
attendanceSchema.index({ date: 1, classAssigned: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
