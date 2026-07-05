const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    classAssigned: {
        type: String,
        required: true,
    },
    rollNumber: {
        type: String,
        required: true,
        unique: true,
    },
    photo: {
        type: String,
        default: 'https://via.placeholder.com/150', // Default placeholder
    },
    parentDetails: {
        name: { type: String, required: true },
        phone: { type: String, required: true },
    },
    attendance: {
        type: Number,
        default: 0, // Percentage or days
    },
    feesStatus: {
        type: String,
        enum: ['Paid', 'Pending'],
        default: 'Pending',
    }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
