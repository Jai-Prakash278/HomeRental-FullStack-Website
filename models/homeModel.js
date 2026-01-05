const mongoose = require('mongoose');

const homeSchema = new mongoose.Schema({
    houseName: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    rating: {
        type: Number,
        required: true
    },
    imageUrl: String,
    description: String,

    // ✅ Favourite users (array of User IDs)
    favouriteUsers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }]
});

module.exports = mongoose.model('Home', homeSchema);
