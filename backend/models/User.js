const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    gender: { type: String, required: true },
    dob: { type: String, required: true },
    email: { type: String },
    phone: { type: String },
    state: { type: String, required: true },
    city: { type: String, required: true }, 
    hobbies: [String],
    photo: String,
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
