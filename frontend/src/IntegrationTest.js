import React, { useState } from "react";
import "./IntegrationTest.css";

function IntegrationTest() {
  const [backendData, setBackendData] = useState(null);
  const [loading, setLoading] = useState(false);

  const testIntegration = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:5000/");
      const data = await response.json();
      setBackendData(data);
    } catch (error) {
      setBackendData({ error: "Failed to connect to backend" });
    }
    setLoading(false);
  };

  return (
    <div className="it-page">
      <div className="it-card">
        <h1 className="it-title">🚀 Backend + Frontend Integration Test</h1>

        <div className="it-actions">
          <button className="it-btn it-btn-primary" onClick={testIntegration}>
            Test API
          </button>
        </div>

        {loading && <p className="it-status">Testing connection...</p>}

        {backendData && (
          <div className="it-result">
            <pre>{JSON.stringify(backendData, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default IntegrationTest;
