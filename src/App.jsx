import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";

function App() {
  return (
    <div>
      <Navbar />
      <SearchBar />
      <footer>
        <p>
          <strong>Medical Disclaimer:</strong> This application is for
          informational and educational purposes only. It is not a substitute
          for professional medical advice, diagnosis, or treatment. Always
          consult a qualified healthcare professional regarding medical
          questions or treatment decisions.
        </p>
      </footer>
    </div>
  );
}

export default App;