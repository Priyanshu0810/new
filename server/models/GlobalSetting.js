const mongoose = require('mongoose');

const globalSettingSchema = new mongoose.Schema({
    key: { type: String, required: true, unique: true }, // e.g. 'admissionsOpen'
    value: { type: mongoose.Schema.Types.Mixed, required: true }
}, { timestamps: true });

module.exports = mongoose.model('GlobalSetting', globalSettingSchema);
