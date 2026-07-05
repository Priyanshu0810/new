const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
    examName: {
        type: String,
        required: true,
    },
    classAssigned: {
        type: String,
        required: true,
    },
    subject: {
        type: String,
        required: true,
    },
    marks: [{
        studentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Student',
            required: true,
        },
        score: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        }
    }],
    status: {
        type: String,
        enum: ['Draft', 'Published'],
        default: 'Draft',
    }
}, { timestamps: true });

// A subject can only have one result per exam per class
resultSchema.index({ examName: 1, classAssigned: 1, subject: 1 }, { unique: true });

module.exports = mongoose.model('Result', resultSchema);
