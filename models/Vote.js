const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
  candidate: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref:'User' }
});

module.exports = mongoose.model('Vote', voteSchema);
