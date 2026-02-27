'use client';

import { useState } from 'react';
import { Sparkles, Wand2, Brain, Target, TrendingUp, X, ChevronDown, ChevronUp } from 'lucide-react';

interface CVAIAssistantDebugProps {
  cvData: any;
  onApplySuggestion: (suggestion: any) => void;
  onGenerateContent: (section: string, content: string) => void;
}

export default function CVAIAssistantDebug({ cvData, onApplySuggestion, onGenerateContent }: CVAIAssistantDebugProps) {
  const [isOpen, setIsOpen] = useState(true); // Start open for debugging
  const [activeTab, setActiveTab] = useState<'analyze' | 'generate' | 'improve'>('analyze');
  const [loading, setLoading] = useState(false);

  const analyzeCV = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      console.log('CV Analysis completed');
    }, 2000);
  };

  const generateContent = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      console.log('Content generated');
      onGenerateContent('summary', 'Generated professional summary text');
    }, 1500);
  };

  return (
    <>
      {/* Debug Info */}
      <div className="fixed top-4 left-4 bg-yellow-100 border border-yellow-300 rounded-lg p-2 text-xs z-40">
        <div>AI Assistant Debug</div>
        <div>isOpen: {isOpen.toString()}</div>
        <div>cvData: {cvData ? 'Available' : 'Missing'}</div>
      </div>

      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 z-50 border-2 border-white animate-pulse"
        >
          <Sparkles className="w-6 h-6" />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-8 right-8 w-96 bg-white rounded-xl shadow-2xl z-50 border border-gray-200 overflow-hidden">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                <h3 className="font-semibold">CV AI Assistant (DEBUG)</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-gray-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('analyze')}
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'analyze'
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Target className="w-4 h-4 inline mr-1" />
              Analyze
            </button>
            <button
              onClick={() => setActiveTab('generate')}
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'generate'
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Wand2 className="w-4 h-4 inline mr-1" />
              Generate
            </button>
          </div>

          {/* Content */}
          <div className="p-4 max-h-96 overflow-y-auto">
            {activeTab === 'analyze' && (
              <div className="space-y-4">
                <p className="text-sm text-gray-600">Debug: Analysis functionality</p>
                <button
                  onClick={analyzeCV}
                  disabled={loading}
                  className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? 'Analyzing...' : 'Test Analyze'}
                </button>
              </div>
            )}

            {activeTab === 'generate' && (
              <div className="space-y-4">
                <p className="text-sm text-gray-600">Debug: Generation functionality</p>
                <button
                  onClick={generateContent}
                  disabled={loading}
                  className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? 'Generating...' : 'Test Generate'}
                </button>
              </div>
            )}

            {loading && (
              <div className="flex items-center justify-center py-4">
                <div className="text-center">
                  <div className="w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Processing...</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}