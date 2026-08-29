import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="app-main">
        <SearchBar />
      </main>

      <footer className="app-footer">
        <div className="disclaimer">
          <div className="disclaimer-icon">i</div>

          <p>
            <strong>Medical Disclaimer:</strong> This application is for
            informational and educational purposes only. It is not a substitute
            for professional medical advice, diagnosis, or treatment. Always
            consult a qualified healthcare professional regarding medical
            questions or treatment decisions.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;