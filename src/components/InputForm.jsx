"use client";
import React, { useState } from "react";

function InputForm({ onAnalyze, isLoading }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) {
      setError("Please enter some text to analyze");
      return;
    }

    if (text.length > 5000) {
      setError("Text is too long. Maximum 5000 characters allowed.");
      return;
    }

    setError("");
    onAnalyze(text);
  };

  const handleTextChange = (e) => {
    setText(e.target.value);
    if (error) setError("");
  };

  const clearText = () => {
    setText("");
    setError("");
  };

  const sampleTexts = [
    "I absolutely love this product! It's amazing and exceeded my expectations.",
    "This is terrible. I'm very disappointed with the quality.",
    "It's okay, nothing special but does the job.",
    "Outstanding service and incredible quality. Highly recommended!",
    "Worst experience ever. Complete waste of money.",
  ];

  const handleSampleClick = (sampleText) => {
    setText(sampleText);
    setError("");
  };

  return (
    <section className="card p-6">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Analyze Text Sentiment
        </h2>
        <p className="text-gray-600">
          Enter any text below and our AI will analyze its sentiment in
          real-time.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="text-input"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Text to Analyze
          </label>
          <textarea
            id="text-input"
            value={text}
            onChange={handleTextChange}
            placeholder="Enter your text here... (e.g., 'I love this product!' or 'This is disappointing')"
            rows="6"
            className={`input-field resize-none ${
              error
                ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                : ""
            }`}
            disabled={isLoading}
          />
          <div className="flex justify-between items-center mt-1">
            <span
              className={`text-sm ${
                text.length > 4500 ? "text-red-500" : "text-gray-500"
              }`}
            >
              {text.length}/5000 characters
            </span>
            {text && (
              <button
                type="button"
                onClick={clearText}
                className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                disabled={isLoading}
              >
                Clear
              </button>
            )}
          </div>
          {error && (
            <p className="mt-1 text-sm text-red-600" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={isLoading || !text.trim()}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Analyzing<span className="loading-dots"></span>
              </>
            ) : (
              "Analyze Sentiment"
            )}
          </button>
        </div>
      </form>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">
          Try these examples:
        </h3>
        <div className="grid grid-cols-1 gap-2">
          {sampleTexts.map((sample, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleSampleClick(sample)}
              disabled={isLoading}
              className="text-left p-3 text-sm bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-200 border border-gray-200 hover:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              "{sample}"
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default InputForm;
