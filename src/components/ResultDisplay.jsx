"use client";
import React from "react";

function ResultDisplay({ result, inputText }) {
  if (!result) return null;

  const getSentimentColor = (sentiment) => {
    switch (sentiment?.toLowerCase()) {
      case "positive":
        return "sentiment-positive";
      case "negative":
        return "sentiment-negative";
      case "neutral":
        return "sentiment-neutral";
      default:
        return "bg-gray-50 border-gray-200 text-gray-800";
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment?.toLowerCase()) {
      case "positive":
        return "😊";
      case "negative":
        return "😞";
      case "neutral":
        return "😐";
      default:
        return "🤔";
    }
  };

  const formatPercentage = (value) => {
    return (value * 100).toFixed(1);
  };

  const sortedProbabilities = Object.entries(result.probabilities || {}).sort(
    ([, a], [, b]) => b - a
  );

  return (
    <section className="card p-6 animate-slide-up">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Analysis Results
        </h2>
        <p className="text-gray-600">
          Here's what our AI detected about your text's sentiment:
        </p>
      </header>

      {/* Main Result */}
      <div
        className={`p-6 rounded-xl border-2 mb-6 ${getSentimentColor(
          result.sentiment
        )}`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">
              {getSentimentIcon(result.sentiment)}
            </span>
            <div>
              <h3 className="text-xl font-bold capitalize">
                {result.sentiment}
              </h3>
              <p className="text-sm opacity-80">
                Confidence: {formatPercentage(result.confidence)}%
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">
              {formatPercentage(result.confidence)}%
            </div>
            <div className="text-sm opacity-80">Confident</div>
          </div>
        </div>

        {/* Confidence Bar */}
        <div className="w-full bg-white bg-opacity-50 rounded-full h-2">
          <div
            className="bg-current h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${formatPercentage(result.confidence)}%` }}
          ></div>
        </div>
      </div>

      {/* Detailed Probabilities */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Detailed Analysis
        </h3>
        <div className="space-y-3">
          {sortedProbabilities.map(([sentiment, probability]) => (
            <div
              key={sentiment}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <span className="text-xl">{getSentimentIcon(sentiment)}</span>
                <span className="font-medium capitalize text-gray-900">
                  {sentiment}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ease-out ${
                      sentiment.toLowerCase() === "positive"
                        ? "bg-success-500"
                        : sentiment.toLowerCase() === "negative"
                        ? "bg-danger-500"
                        : "bg-warning-500"
                    }`}
                    style={{ width: `${formatPercentage(probability)}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-700 w-12 text-right">
                  {formatPercentage(probability)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Text Display */}
      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          Analyzed Text
        </h3>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <p className="text-gray-700 leading-relaxed">"{inputText}"</p>
        </div>

        {result.processed_text && (
          <details className="mt-4">
            <summary className="cursor-pointer text-sm text-gray-600 hover:text-gray-800 transition-colors">
              View processed text (technical details)
            </summary>
            <div className="mt-2 p-3 bg-gray-100 rounded text-sm text-gray-600 font-mono">
              {result.processed_text || "No processed text available"}
            </div>
          </details>
        )}
      </div>

      {/* Tips */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">
          💡 Understanding the Results
        </h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>
            • <strong>Confidence</strong> shows how certain the AI is about its
            prediction
          </li>
          <li>
            • <strong>Probabilities</strong> show the likelihood for each
            sentiment category
          </li>
          <li>• Higher confidence generally means more reliable results</li>
        </ul>
      </div>
    </section>
  );
}

export default ResultDisplay;
