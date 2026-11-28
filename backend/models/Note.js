const mongoose = require("mongoose");

const NoteSchema = new mongoose.Schema({
  topic: String,
  content: String
});

module.exports = mongoose.model("Note", NoteSchema);