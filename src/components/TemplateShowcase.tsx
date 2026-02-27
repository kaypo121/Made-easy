'use client';

import { useState } from 'react';
import { mockCVTemplates, templateCategories } from '@/lib/cv-templates';
import { Sparkles, Users, Palette, Layout, ArrowRight, Target, TrendingUp } from 'lucide-react';

interface TemplateShowcaseProps {
  onSelectTemplate: (templateId: string) => void;
}

export default function TemplateShowcase({ onSelectTemplate }: TemplateShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredTemplate, setHoveredTemplate] = useState<string | null>(null);

  const filteredTemplates = selectedCategory === 'all' 
    ? mockCVTemplates 
    : mockCVTemplates.filter(template => template.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Technology': return <Palette className="w-4 h-4" />;
      case 'Business': return <Users className="w-4 h-4" />;
      case 'Creative': return <Palette className="w-4 h-4" />;
      case 'Healthcare': return <Users className="w-4 h-4" />;
      case 'Education': return <Layout className="w-4 h-4" />;
      case 'Sales': return <Users className="w-4 h-4" />;
      case 'Finance': return <Layout className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Professional CV Templates
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Choose from our collection of professionally designed templates, 
            enhanced with AI-powered content suggestions
          </p>
        </div>
      </div>

      <div className="container-custom py-12">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {templateCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {getCategoryIcon(category.name)}
              <span className="text-sm font-medium">{category.name}</span>
              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full ml-1">
                {category.count}
              </span>
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
              onMouseEnter={() => setHoveredTemplate(template.id)}
              onMouseLeave={() => setHoveredTemplate(null)}
            >
              {/* Template Preview */}
              <div className="relative h-64 bg-gradient-to-br from-gray-50 to-gray-100 p-6">
                <div 
                  className="w-full h-full rounded-lg shadow-inner transition-all duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${template.colors.primary}, ${template.colors.secondary})`
                  }}
                >
                  {/* Mock CV Preview */}
                  <div className="p-4 text-white h-full flex flex-col justify-between">
                    <div>
                      <div className="h-3 bg-white bg-opacity-30 rounded mb-2 w-3/4"></div>
                      <div className="h-2 bg-white bg-opacity-20 rounded mb-1 w-1/2"></div>
                      <div className="h-2 bg-white bg-opacity-20 rounded w-1/3"></div>
                    </div>
                    <div className="space-y-1">
                      <div className="h-1 bg-white bg-opacity-20 rounded"></div>
                      <div className="h-1 bg-white bg-opacity-20 rounded w-5/6"></div>
                      <div className="h-1 bg-white bg-opacity-20 rounded w-2/3"></div>
                    </div>
                  </div>
                </div>

                {/* AI Badge */}
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-purple-600" />
                  <span className="text-xs font-medium text-purple-600">AI Enhanced</span>
                </div>

                {/* Hover Overlay */}
                {hoveredTemplate === template.id && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center transition-all duration-300">
                    <button
                      onClick={() => onSelectTemplate(template.id)}
                      className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2"
                    >
                      Use Template
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Template Info */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span 
                    className="px-2 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: template.colors.primary + '20',
                      color: template.colors.primary
                    }}
                  >
                    {template.category}
                  </span>
                  <span className="text-xs text-gray-500 capitalize">
                    {template.layout} layout
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {template.name}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4">
                  {template.description}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-gray-700 mb-2">KEY FEATURES:</h4>
                  <div className="flex flex-wrap gap-1">
                    {template.features.slice(0, 3).map((feature, index) => (
                      <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Target Audience */}
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-gray-700 mb-2">PERFECT FOR:</h4>
                  <div className="flex flex-wrap gap-1">
                    {template.targetAudience.slice(0, 3).map((audience, index) => (
                      <span key={index} className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                        {audience}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => onSelectTemplate(template.id)}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
                >
                  Start with {template.name}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Layout className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No templates found</h3>
            <p className="text-gray-600">Try selecting a different category</p>
          </div>
        )}
      </div>

      {/* AI Features Section */}
      <div className="bg-gray-50 py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-purple-600" />
              <h2 className="text-3xl font-bold text-gray-900">AI-Powered Features</h2>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our templates come with intelligent AI assistance to help you create a compelling CV
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Content Suggestions</h3>
              <p className="text-gray-600 text-sm">
                Get personalized suggestions for your industry and role
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">ATS Optimization</h3>
              <p className="text-gray-600 text-sm">
                Ensure your CV passes applicant tracking systems
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-time Feedback</h3>
              <p className="text-gray-600 text-sm">
                Get instant feedback and improvements as you build
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}