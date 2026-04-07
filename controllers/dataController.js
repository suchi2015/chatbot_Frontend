const Incident = require('../models/Incident');
const UploadSession = require('../models/UploadSession');

const getIncidents = async (req, res) => {
    try {
        const { page = 1, limit = 10, batchId } = req.query;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        // Build filter object
        const filter = {};
        if (batchId) filter.batchId = batchId;

        const totalRecords = await Incident.countDocuments(filter);
        const incidents = await Incident.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        res.status(200).json({
            data: incidents,
            currentPage: parseInt(page),
            totalPages: Math.ceil(totalRecords / parseInt(limit)),
            totalRecords: totalRecords,
            limit: parseInt(limit)
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching incidents', error: error.message });
    }
};

const getStats = async (req, res) => {
    try {
        const { batchId } = req.query;

        // Build filter object for aggregation
        const matchStage = {};
        if (batchId) {
            matchStage.batchId = new require('mongoose').Types.ObjectId(batchId);
        }

        const stats = await Incident.aggregate([
            { $match: Object.keys(matchStage).length ? matchStage : {} },
            {
                $facet: {
                    byStatus: [
                        { $group: { _id: '$state', count: { $sum: 1 } } }
                    ],
                    byPriority: [
                        { $group: { _id: '$priority', count: { $sum: 1 } } }
                    ],
                    totalCount: [
                        { $count: 'total' }
                    ]
                }
            }
        ]);
        res.status(200).json(stats[0]);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching stats', error: error.message });
    }
};

const getSessions = async (req, res) => {
    try {
        const sessions = await UploadSession.find().sort({ uploadedAt: -1 });
        res.status(200).json(sessions);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching sessions', error: error.message });
    }
};

module.exports = { getIncidents, getStats, getSessions };
