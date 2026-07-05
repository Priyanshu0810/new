const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema({
    studentName: { type: String, required: true },
    parentInfo: {
        name: { type: String, required: true },
        phone: { type: String, required: true },
    },
    targetClass: { type: String, required: true },
    photoUrl: { type: String, default: 'https://via.placeholder.com/150' },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    govtId: { type: String, required: true },
    status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Admission', admissionSchema);
