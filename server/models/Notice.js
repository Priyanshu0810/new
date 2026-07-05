const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    authorRole: { type: String, required: true }, // admin or class_teacher
    classAssigned: { type: String, default: 'All' }, // 'All' for admin notices, specific class for class teacher
    datePosted: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Notice', noticeSchema);
