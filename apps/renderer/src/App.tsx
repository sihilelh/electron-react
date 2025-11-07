import { useState } from "react";
import { getVersion } from "./services/version.service";
import "./index.css";

function App() {
  const [loading, setLoading] = useState(false);

  const handleGetVersion = async () => {
    try {
      setLoading(true);
      const version = await getVersion();
      alert(`App Version: ${version}`);
    } catch (error) {
      alert(
        `Failed to get version: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="heading">Electron + React + TypeScript</h1>
        <p className="subheading">
          Click the button to see a hello world alert with version info!
        </p>
        <button
          onClick={handleGetVersion}
          disabled={loading}
          className="button"
        >
          <span className="button-text">
            {loading && <span className="spinner" />}
            {loading ? "Loading..." : "Show Hello World Alert"}
          </span>
        </button>
      </div>
    </div>
  );
}

export default App;
