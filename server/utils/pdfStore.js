let pdfText = "";

module.exports = {
  setText: (text) => {
    pdfText = text;
  },

  getText: () => {
    return pdfText;
  },
};