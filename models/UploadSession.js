const mongoose = require('mongoose');

const uploadSessionSchema = new mongoose.Schema({
    filename: { type: String, required: true },
    totalRecords: { type: Number, required: true },
    uploadedAt: { type: Date, default: Date.now },
    batchId: { type: String, required: true, unique: true }
}, { timestamps: true });

module.exports = mongoose.model('UploadSession', uploadSessionSchema);
