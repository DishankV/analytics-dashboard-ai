import { useEffect, useState } from "react";
import apiClient from "./api/client";
import "./index.css";

function App() {
  const [status, setStatus] = useState("Loading...");
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    apiClient
      .get("/")
      .then((res) => {
        setStatus(res.data.message);
        setConnected(true);
      })
      .catch((err) => {
        setStatus("Backend connection failed: " + err.message);
        setConnected(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl max-w-md w-full">
        <h1 className="text-4xl font-bold text-blue-600 mb-4 text-center">
          AI Analytics Dashboard
        </h1>
        <div className="flex items-center justify-between mb-4">
          <span className="text-gray-700 font-medium">Backend Status:</span>
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              connected
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {connected ? "● Connected" : "● Disconnected"}
          </span>
        </div>
        <p className="text-gray-600 text-center">{status}</p>

        {connected && (
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800 text-center">
              ✅ Setup successful! Ready to build amazing features.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
