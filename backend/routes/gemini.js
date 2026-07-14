const express = require('express');
const https = require('https');

const router = express.Router();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const MODEL = 'gemini-3.5-flash';

async function callGemini(prompt) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    });

    const options = {
      hostname: 'generativelanguage.googleapis.com',
      path: `/v1beta/models/${MODEL}:generateContent`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': GEMINI_API_KEY
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.error) {
            reject(new Error(parsed.error.message));
          } else {
            const text = parsed.candidates[0].content.parts[0].text;
            resolve(text);
          }
        } catch (err) {
          reject(err);
        }
      });
    });

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

// Generate a question
router.post('/question', async (req, res) => {
  try {
    const { topic, difficulty } = req.body;

    const prompt = `You are an expert technical interviewer.
Generate exactly ONE interview question for a Computer Science student.
Topic: ${topic}
Difficulty: ${difficulty}

Respond in this exact JSON format with no extra text:
{
  "question": "your question here"
}`;

    const text = await callGemini(prompt);
    const cleaned = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleaned);
    res.json(parsed);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Evaluate an answer
router.post('/evaluate', async (req, res) => {
  try {
    const { topic, difficulty, question, userAnswer } = req.body;

    const prompt = `You are an expert technical interviewer evaluating a student's answer.
Topic: ${topic}
Difficulty: ${difficulty}
Question: ${question}
Student's Answer: ${userAnswer}

Evaluate the answer and respond in this exact JSON format with no extra text:
{
  "score": <number between 1 and 10>,
  "feedback": "specific feedback on what was good and what was missing",
  "modelAnswer": "the ideal complete answer to this question"
}`;

    const text = await callGemini(prompt);
    const cleaned = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleaned);
    res.json(parsed);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;