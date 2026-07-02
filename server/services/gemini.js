const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

async function askGemini(question, context) {
  const result = await model.generateContent(
    `Answer using context:\n${context}\n\nQuestion: ${question}`
  );

  return result.response.text();
}

module.exports = askGemini;