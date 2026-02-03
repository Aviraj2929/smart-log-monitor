"use client";

import { useState } from "react";

export default function Dashboard() {
  const [logs, setLogs] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyzeLogs() {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ logs }),
      });

      const data = await res.json();
      if (!data.success) throw new Error();

      setResult(data);
    } catch {
      setError("Failed to analyze logs. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-slate-800">
            Smart Log Monitor
          </h1>
          <p className="text-slate-600 mt-2">
            Analyze server logs using Trie-based pattern detection
          </p>
        </header>

        {/* Input Card */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-lg font-semibold mb-3 text-slate-700">
            Log Input
          </h2>

          <textarea
            className="w-full h-44 p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Paste server logs here..."
            value={logs}
            onChange={(e) => setLogs(e.target.value)}
          />

          <div className="text-right mt-4">
            <button
              onClick={analyzeLogs}
              disabled={loading || !logs.trim()}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? "Analyzing..." : "Analyze Logs"}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold mb-6 text-slate-800">
              Analysis Summary
            </h2>

            {/* Total */}
            <div className="mb-6 p-4 bg-slate-100 rounded-lg text-center">
              <p className="text-slate-600">Total Keywords Detected</p>
              <p className="text-3xl font-bold text-slate-800">
                {result.totalKeywordsDetected}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.entries(result.stats).map(([key, value]) => (
                <div
                  key={key}
                  className={`p-4 rounded-lg text-center font-semibold
                    ${key === "ERROR" ? "bg-red-100 text-red-700" : ""}
                    ${key === "WARNING" ? "bg-yellow-100 text-yellow-700" : ""}
                    ${key === "FAILED" ? "bg-orange-100 text-orange-700" : ""}
                    ${key === "TIMEOUT" ? "bg-purple-100 text-purple-700" : ""}
                    ${key === "CRITICAL" ? "bg-rose-100 text-rose-700" : ""}
                  `}
                >
                  <p className="text-sm">{key}</p>
                  <p className="text-2xl">{value as number}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
