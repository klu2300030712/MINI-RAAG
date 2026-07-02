import Upload from "./components/Upload";
import Chat from "./components/Chat";

function App() {
  return (
    <div className="app">
      <div className="header">
        <h1>📄 MINI RAG AI</h1>
        <p>✨ Upload your PDF and ask anything about it! ✨</p>
      </div>

      <div className="container">
        <Upload />
        <Chat />
      </div>

      <div className="footer">
        Made with 💜 using React + Flask + Gemini AI
      </div>
    </div>
  );
}

export default App;