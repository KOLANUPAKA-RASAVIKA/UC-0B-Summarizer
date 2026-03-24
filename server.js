import express from "express";

const app = express();
app.use(express.json());

// Simple summarizer function
function summarizeText(text) {
  const sentences = text.split(".");
  
  // Take first 2 sentences (basic summary)
  let summary = sentences.slice(0, 2).join(".");
  
  return summary.trim() + ".";
}

// API route
app.post("/summarize", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.json({ error: "Please provide text" });
  }

  const summary = summarizeText(text);

  res.json({ summary });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});