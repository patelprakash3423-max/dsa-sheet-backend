const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

// Get current user
router.get("/me", auth, async (req, res) => {
  const user = req.user;
  res.json({
    id: user._id,
    name: user.name,
    email: user.email,
    completedProblems: user.completedProblems,
  });
});

// Update problem progress
router.post("/me/progress", auth, async (req, res) => {
  const { problemId, completed } = req.body;
  const user = req.user;

  const index = user.completedProblems.findIndex(
    (id) => id.toString() === problemId
  );

  if (completed && index === -1) user.completedProblems.push(problemId);
  if (!completed && index !== -1) user.completedProblems.splice(index, 1);

  await user.save();
  res.json({ completedProblems: user.completedProblems });
});

module.exports = router;
