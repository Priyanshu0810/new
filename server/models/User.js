const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['admin', 'student', 'class_teacher', 'subject_teacher'],
        required: true,
    },
    classAssigned: {
        type: String,
        default: null, // e.g. "10A"
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
