const mongoose = require("mongoose");

const subProblemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  level: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Easy" },
  youtube: String,
  leetcode: String,
  article: String,
  completed: { type: Boolean, default: false },
});

const problemSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g. Arrays, Strings
  problems: [subProblemSchema],
});

module.exports = mongoose.model("Problem", problemSchema);
