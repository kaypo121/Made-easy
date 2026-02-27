'use client';

import { useState } from 'react';
import { Sparkles, Wand2, Brain, Target, TrendingUp, X, ChevronDown, ChevronUp } from 'lucide-react';
import { CVData } from '@/lib/gemini';

interface AISuggestion {
  section: 'personalInfo' | 'summary' | 'experience' | 'education' | 'skills';
  field: string;
  current: string;
  suggested: string;
  reason: string;
  priority: 'high' | 'medium' | 'low';
}

interface AIResponse {
  suggestions: AISuggestion[];
  general_feedback: string;
  ats_score: number;
  industry_focus: string;
  missing_elements: string[];
  generated_content?: string;
}

interface CVAIAssistantProps {
  cvData: CVData;
  onApplySuggestion: (suggestion: AISuggestion) => void;
  onGenerateContent: (section: string, content: string) => void;
}

export default function CVAIAssistant({ cvData, onApplySuggestion, onGenerateContent }: CVAIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'analyze' | 'generate' | 'improve'>('analyze');
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<AIResponse | null>(null);
  const [userRequest, setUserRequest] = useState('');
  const [generateSection, setGenerateSection] = useState('summary');
  const [generateContext, setGenerateContext] = useState('');
  const [expandedSuggestions, setExpandedSuggestions] = useState<number[]>([]);

  const analyzeCV = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/cv/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cvData,
          request: userRequest,
          action: 'analyze'
        }),
      });

      const data = await response.json();
      if (data.success) {
        setAiResponse(data.result);
      } else {
        alert('AI analysis failed: ' + data.error);
      }
    } catch (error) {
      console.error('AI analysis error:', error);
      alert('Failed to analyze CV');
    } finally {
      setLoading(false);
    }
  };

  const generateContent = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/cv/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cvData,
          action: 'generate',
          section: generateSection,
          context: generateContext
        }),
      });

      const data = await response.json();
      if (data.success) {
        setAiResponse(data.result);
        if (data.result.generated_content) {
          onGenerateContent(generateSection, data.result.generated_content);
        }
      } else {
        alert('Content generation failed: ' + data.error);
      }
    } catch (error) {
      console.error('Content generation error:', error);
      alert('Failed to generate content');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const toggleSuggestion = (index: number) => {
    setExpandedSuggestions(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 z-50 border-2 border-white"
      >
        <Sparkles className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-8 right-8 w-96 bg-white rounded-xl shadow-2xl z-50 border border-gray-200 overflow-hidden">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            <h3 className="font-semibold">CV AI Assistant</h3>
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
        <button
          onClick={() => setActiveTab('improve')}
          className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === 'improve'
              ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          <TrendingUp className="w-4 h-4 inline mr-1" />
          Improve
        </button>
      </div>

      {/* Content */}
      <div className="p-4 max-h-96 overflow-y-auto">
        {activeTab === 'analyze' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What would you like help with? (optional)
              </label>
              <textarea
                value={userRequest}
                onChange={(e) => setUserRequest(e.target.value)}
                placeholder="e.g., 'I'm applying for a marketing manager position' or 'Help me make my experience sound more impactful'"
                className="w-full p-2 border border-gray-300 rounded-lg text-sm resize-none h-20 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={analyzeCV}
              disabled={loading}
              className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Analyze My CV
                </>
              )}
            </button>
          </div>
        )}

        {activeTab === 'generate' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Section to Generate
              </label>
              <select
                value={generateSection}
                onChange={(e) => setGenerateSection(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="summary">Professional Summary</option>
                <option value="experience">Experience Description</option>
                <option value="skills">Skills List</option>
                <option value="education">Education Details</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Context (job title, industry, experience level)
              </label>
              <textarea
                value={generateContext}
                onChange={(e) => setGenerateContext(e.target.value)}
                placeholder="e.g., 'Software engineer with 5 years experience in fintech, specializing in React and Node.js'"
                className="w-full p-2 border border-gray-300 rounded-lg text-sm resize-none h-20 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={generateContent}
              disabled={loading || !generateContext}
              className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  Generate Content
                </>
              )}
            </button>
          </div>
        )}

        {activeTab === 'improve' && aiResponse && (
          <div className="space-y-4">
            {aiResponse.ats_score > 0 && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">ATS Score</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getScoreColor(aiResponse.ats_score)}`}>
                    {aiResponse.ats_score}/100
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      aiResponse.ats_score >= 80 ? 'bg-green-500' :
                      aiResponse.ats_score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${aiResponse.ats_score}%` }}
                  />
                </div>
              </div>
            )}

            {aiResponse.general_feedback && (
              <div className="bg-blue-50 p-3 rounded-lg">
                <h4 className="text-sm font-semibold text-blue-900 mb-1">AI Feedback</h4>
                <p className="text-sm text-blue-800">{aiResponse.general_feedback}</p>
              </div>
            )}

            {aiResponse.suggestions.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Suggestions ({aiResponse.suggestions.length})</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {aiResponse.suggestions.map((suggestion, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg">
                      <button
                        onClick={() => toggleSuggestion(index)}
                        className="w-full p-2 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(suggestion.priority)}`}>
                            {suggestion.priority}
                          </span>
                          <span className="text-sm font-medium text-gray-900 capitalize">
                            {suggestion.section}
                          </span>
                        </div>
                        {expandedSuggestions.includes(index) ? (
                          <ChevronUp className="w-4 h-4 text-gray-500" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-gray-500" />
                        )}
                      </button>
                      {expandedSuggestions.includes(index) && (
                        <div className="px-2 pb-2 border-t border-gray-100">
                          <div className="text-xs text-gray-600 mb-1">
                            <strong>Current:</strong> {suggestion.current}
                          </div>
                          <div className="text-xs text-green-700 mb-1">
                            <strong>Suggested:</strong> {suggestion.suggested}
                          </div>
                          <div className="text-xs text-gray-600 mb-2">
                            <strong>Why:</strong> {suggestion.reason}
                          </div>
                          <button
                            onClick={() => onApplySuggestion(suggestion)}
                            className="text-xs bg-purple-600 text-white px-2 py-1 rounded hover:bg-purple-700 transition-colors"
                          >
                            Apply Suggestion
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {loading && (
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
              <p className="text-sm text-gray-600">AI is working on your CV...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}