const express = require("express");
const askGemini = require("../services/gemini");
const pdfStore = require("../utils/pdfStore");

const router = express.Router();

router.post("/chat", async (req, res) => {
  try {
    const { question } = req.body;

    const context = pdfStore.getText();

    if (!context) {
      return res.status(400).json({
        answer: "Please upload a PDF first.",
      });
    }

    const answer = await askGemini(question, context);

    res.json({ answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      answer: "Something went wrong.",
    });
  }
});

module.exports = router;