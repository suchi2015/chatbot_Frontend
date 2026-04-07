const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
    number: { type: String, required: true },
    priority: { type: String },
    state: { type: String },
    opened: { type: Date },
    assignmentGroup: { type: String },
    assignedTo: { type: String },
    service: { type: String },
    configurationItem: { type: String },
    class: { type: String },
    batchId: { type: mongoose.Schema.Types.ObjectId, ref: 'UploadSession', required: true },
}, { timestamps: true });

module.exports = mongoose.model('Incident', incidentSchema);
