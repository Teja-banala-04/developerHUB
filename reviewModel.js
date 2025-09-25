const mongoose = require('mongoose');

const reviewSchema = mongoose.Schema(
    {
        taskprovider: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "devUser",
            required: true
        },
        taskworker: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "devUser",
            required: true
        },
        rating: {
            type: Number,
            required: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('review', reviewSchema);
