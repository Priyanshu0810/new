const mongoose = require('mongoose');

const homeworkSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    subject: { type: String, required: true },
    classAssigned: { type: String, required: true },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ['Draft', 'Published'], default: 'Draft' }, // Draft = Pending approval
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Subject teacher ID
}, { timestamps: true });

module.exports = mongoose.model('Homework', homeworkSchema);
