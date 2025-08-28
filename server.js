const express = require("express");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());
const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI("AIzaSyC1O-nzgZwhahG4AB_To14R6YpnqXmZGPM");


app.post("/chat", async (req, res) => {
  const { message } = req.body || {};
  if (!message) return res.status(400).json({ text: "Message is required" });

  try {
    const lowerMsg = message.toLowerCase();

    if (
      lowerMsg.includes("owner") ||
      lowerMsg.includes("developed you") ||
      lowerMsg.includes("creator") ||
      lowerMsg.includes("who made you")
    ) {
      return res.json({ text: `${lowerMsg} Mohamed Ashiq` });
    }
    if (lowerMsg.includes("ashiq")) {
      return res.json({
        text: `Mohamed Ashiq is a professional software developer. 
He specializes in web development, React, Node.js, and AI integration. 
He is skilled in a wide range of technologies including JavaScript, TypeScript, React, Node.js, MongoDB, and cloud platforms. 
Mohamed has experience building scalable applications, designing intuitive user interfaces, and implementing AI-powered solutions. 
He is passionate about technology, problem-solving, and continuous learning. 
In his free time, he contributes to open-source projects, writes technical tutorials, and mentors aspiring developers. 
He is known for creativity, dedication, and delivering high-quality software solutions.`,
      });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(message);
    const response = await result.response;
    const text = await response.text();

    res.json({ text });
  } catch (err) {
    console.error("Gemini API error:", err);
    res.status(500).json({ text: "Error fetching AI response" });
  }
});

app.listen(8088, () => {
  console.log("Server is running on port 8088");
});
