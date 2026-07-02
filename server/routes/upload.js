const express = require("express");
const multer = require("multer");

const fs = require("fs");
const pdfStore = require("../utils/pdfStore");
const pdf = require("pdf-parse");
const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + file.originalname);
  },
});

const upload = multer({ storage });

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const dataBuffer = fs.readFileSync(req.file.path);
    const data = await pdf(dataBuffer);

    pdfStore.setText(data.text);

    res.json({
      message: "PDF uploaded successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error uploading PDF",
    });
  }
});

module.exports = router;