import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());

// Load knowledge base
const knowledge = JSON.parse(fs.readFileSync("knowledge.json", "utf-8"));

// Simple similarity function
function similarity(a, b) {
  a = a.toLowerCase();
  b = b.toLowerCase();
  const aWords = a.split(" ");
  const bWords = b.split(" ");
  let matches = 0;
  for (let word of aWords) {
    if (bWords.includes(word)) matches++;
  }
  return matches / Math.max(aWords.length, bWords.length);
}

function getAnswer(userMsg) {
  let bestMatch = { score: 0, answer: "Sorry, I don't understand that yet." };

  for (let entry of knowledge) {
    const score = similarity(userMsg, entry.keyword);
    if (score > bestMatch.score) {
      bestMatch = { score, answer: entry.answer };
    }
  }

  return bestMatch.answer;
}

app.post("/chat", (req, res) => {
  const { message } = req.body;
  const reply = getAnswer(message);
  res.json({ reply });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
