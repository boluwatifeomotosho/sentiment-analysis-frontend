"use client";
import React, { useState } from "react";
import axios from "axios";
import InputForm from "./InputForm";
import ResultDisplay from "./ResultDisplay";

function SentimentAnalyzer() {
  const [result, setResult] = useState(null);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [connectionStatus, setConnectionStatus] = useState("unknown");

  const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

  // Test backend connection on component mount
  React.useEffect(() => {
    const testConnection = async () => {
      try {
        console.log("Testing backend connection...");
        const response = await axios.get(`${API_BASE_URL}/health`, {
          timeout: 5000,
        });
        console.log("Connection test response:", response.data);
        setConnectionStatus("connected");
      } catch (err) {
        console.error("Connection test failed:", err);
        setConnectionStatus("disconnected");
      }
    };

    testConnection();
  }, [API_BASE_URL]);

  const analyzeText = async (text) => {
    setIsLoading(true);
    setError("");
    setResult(null);

    console.log("Starting analysis for text:", text.substring(0, 100) + "...");
    console.log("API URL:", `${API_BASE_URL}/analyze`);

    try {
      const requestData = { text: text };
      console.log("Request data:", requestData);

      const response = await axios.post(
        `${API_BASE_URL}/analyze`,
        requestData,
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 10000, // 10 second timeout
          withCredentials: false,
        }
      );

      console.log("Response received:", response);
      console.log("Response status:", response.status);
      console.log("Response data:", response.data);

      if (response.data && response.data.success) {
        console.log(
          "Analysis successful, setting result:",
          response.data.result
        );
        setResult(response.data.result);
        setInputText(text);
      } else {
        console.log("Analysis failed:", response.data);
        setError(response.data?.error || "Analysis failed - no success flag");
      }
    } catch (err) {
      console.error("Analysis error:", err);
      console.error("Error details:", {
        message: err.message,
        code: err.code,
        response: err.response,
        request: err.request,
      });

      if (err.code === "ECONNABORTED") {
        setError("Request timed out. Please try again.");
      } else if (err.response) {
        console.error(
          "Server responded with error:",
          err.response.status,
          err.response.data
        );
        setError(
          err.response.data?.error || `Server error: ${err.response.status}`
        );
      } else if (err.request) {
        console.error("No response received:", err.request);
        setError(
          "Unable to connect to the server. Please check if the backend is running on http://localhost:5000"
        );
      } else {
        console.error("Request setup error:", err.message);
        setError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
            AI Sentiment Analysis
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the emotional tone of any text using advanced machine
            learning. Perfect for analyzing reviews, feedback, social media
            posts, and more.
          </p>

          {/* Connection Status */}
          <div className="mt-4 mb-6">
            <div
              className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                connectionStatus === "connected"
                  ? "bg-green-100 text-green-800"
                  : connectionStatus === "disconnected"
                  ? "bg-red-100 text-red-800"
                  : "bg-yellow-100 text-yellow-800"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full mr-2 ${
                  connectionStatus === "connected"
                    ? "bg-green-500"
                    : connectionStatus === "disconnected"
                    ? "bg-red-500"
                    : "bg-yellow-500"
                }`}
              ></span>
              Backend:{" "}
              {connectionStatus === "connected"
                ? "Connected"
                : connectionStatus === "disconnected"
                ? "Disconnected"
                : "Checking..."}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <span className="flex items-center">
              <span className="w-2 h-2 bg-success-500 rounded-full mr-2"></span>
              Positive Detection
            </span>
            <span className="flex items-center">
              <span className="w-2 h-2 bg-danger-500 rounded-full mr-2"></span>
              Negative Detection
            </span>
            <span className="flex items-center">
              <span className="w-2 h-2 bg-warning-500 rounded-full mr-2"></span>
              Neutral Detection
            </span>
          </div>
        </header>

        {/* Main Content */}
        <main className="space-y-8">
          <InputForm onAnalyze={analyzeText} isLoading={isLoading} />

          {error && (
            <div className="card p-6 border-red-200 bg-red-50 animate-slide-up">
              <div className="flex items-center">
                <svg
                  className="w-5 h-5 text-red-500 mr-3"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
                <div>
                  <h3 className="text-red-800 font-medium">Analysis Error</h3>
                  <p className="text-red-700 text-sm mt-1">{error}</p>
                </div>
              </div>
            </div>
          )}

          <ResultDisplay result={result} inputText={inputText} />
        </main>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Technology Stack
              </h3>
              <p className="text-sm text-gray-600">
                React, Flask, scikit-learn, NLTK, Tailwind CSS
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Machine Learning
              </h3>
              <p className="text-sm text-gray-600">
                Multinomial Naive Bayes with TF-IDF vectorization
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Features</h3>
              <p className="text-sm text-gray-600">
                Real-time analysis, confidence scoring, detailed probabilities
              </p>
            </div>
          </div>
          <p className="text-gray-500 text-sm">
            Built with ❤️ to showcase full-stack development and machine
            learning skills
          </p>
        </footer>
      </div>
    </div>
  );
}

export default SentimentAnalyzer;
