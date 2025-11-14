// routes/topicRoutes.js
const express = require("express");
const router = express.Router();
const Problem = require("../models/Problem");

// GET all topics
router.get("/", async (req, res) => {
  try {
    const topics = await Problem.find();  // every doc is one topic header
    res.json({ topics });
  } catch (err) {
    console.error("Error fetching topics:", err);
    res.status(500).json({ message: "Server error" });
  }
});


// routes/topicRoutes.js - UPDATED PATCH ROUTE
router.patch("/:topicId/problem/:problemTitle", async (req, res) => {
  try {
    const { topicId, problemTitle } = req.params;
    const { completed } = req.body;

    console.log("Update request received:", { topicId, problemTitle, completed });

    // Find the topic
    const topic = await Problem.findById(topicId);
    if (!topic) {
      console.log("Topic not found with ID:", topicId);
      return res.status(404).json({ message: "Topic not found" });
    }

    console.log("Found topic:", topic.name);
    console.log("Problems array length:", topic.problems.length);
    console.log("First problem item structure:", topic.problems[0]);

    const decodedTitle = decodeURIComponent(problemTitle);
    let problemFound = false;

    // Method 1: Check if problems are directly in topic.problems
    if (topic.problems && topic.problems.length > 0) {
      // Case 1: Problems are directly in topic.problems array
      const directProblem = topic.problems.find(p => p.title === decodedTitle);
      if (directProblem) {
        console.log("Found problem directly in topic.problems:", directProblem.title);
        directProblem.completed = completed;
        problemFound = true;
      }

      // Case 2: Problems are nested in topic.problems[0].problems
      else if (topic.problems[0].problems && Array.isArray(topic.problems[0].problems)) {
        const nestedProblem = topic.problems[0].problems.find(p => p.title === decodedTitle);
        if (nestedProblem) {
          console.log("Found problem in nested structure:", nestedProblem.title);
          nestedProblem.completed = completed;
          problemFound = true;
        }
      }

      // Case 3: Check all possible nested structures
      else {
        for (let problemSet of topic.problems) {
          if (problemSet.problems && Array.isArray(problemSet.problems)) {
            const problem = problemSet.problems.find(p => p.title === decodedTitle);
            if (problem) {
              console.log("Found problem in problemSet:", problem.title);
              problem.completed = completed;
              problemFound = true;
              break;
            }
          }
        }
      }
    }

    if (problemFound) {
      await topic.save();
      console.log("Successfully updated problem status");
      return res.json({ success: true, topic });
    } else {
      console.log("Problem not found with title:", decodedTitle);
      console.log("Available problem titles:");

      // Log all possible problem titles for debugging
      topic.problems.forEach((problemSet, index) => {
        if (problemSet.problems) {
          console.log(`Problem set ${index}:`, problemSet.problems.map(p => p.title));
        } else if (problemSet.title) {
          console.log(`Direct problem ${index}:`, problemSet.title);
        }
      });

      return res.status(404).json({ message: "Problem not found" });
    }

  } catch (error) {
    console.error("Error updating problem:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;