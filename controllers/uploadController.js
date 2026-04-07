const xlsx = require('xlsx');
const Incident = require('../models/Incident');
const UploadSession = require('../models/UploadSession');
const fs = require('fs');

const uploadExcel = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const filePath = req.file.path;
        const workbook = xlsx.readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const data = xlsx.utils.sheet_to_json(sheet);

        if (data.length === 0) {
            fs.unlinkSync(filePath);
            return res.status(400).json({ message: 'Excel file is empty' });
        }

        // Create a new upload session
        // We use Date.now() for the "human readable" batchId string, 
        // but the REAL unique linking is done via savedSession._id (MongoDB ObjectId)
        const session = new UploadSession({
            filename: req.file.originalname,
            totalRecords: data.length,
            batchId: `BATCH-${Date.now()}`
        });
        const savedSession = await session.save();

        // Map Excel columns to Mongoose model fields and include batchId
        const incidents = data.map(row => ({
            number: row['Number'],
            priority: row['Priority'],
            state: row['State'],
            opened: row['Opened'] ? new Date(row['Opened']) : null,
            assignmentGroup: row['Assignment group'],
            assignedTo: row['Assigned to'],
            service: row['Service'],
            configurationItem: row['Configuration Item'],
            class: row['Class'],
            batchId: savedSession._id // Link to the session
        }));

        await Incident.insertMany(incidents);

        // Remove the file after processing
        fs.unlinkSync(filePath);

        res.status(200).json({
            message: 'Excel data uploaded and stored successfully',
            count: incidents.length,
            batchId: savedSession._id
        });
    } catch (error) {
        console.error('Error uploading Excel:', error);
        if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
        res.status(500).json({ message: 'Error processing Excel file', error: error.message });
    }
};

module.exports = { uploadExcel };
