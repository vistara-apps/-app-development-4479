import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { OpenAI } from 'openai'
import { Bot, Lightbulb, FileText, Loader, Plus, ChevronDown, ChevronRight } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

export default function Requirements() {
  const { state, dispatch } = useAppContext()
  const [idea, setIdea] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedRequirements, setGeneratedRequirements] = useState('')
  const [expandedSections, setExpandedSections] = useState({})

  const generateRequirements = async () => {
    if (!idea.trim()) return

    setIsGenerating(true)
    
    try {
      const openai = new OpenAI({
        apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
        baseURL: "https://openrouter.ai/api/v1",
        dangerouslyAllowBrowser: true,
      })

      const prompt = `As a product manager and AI assistant, convert this product idea into detailed requirements:

"${idea}"

Please provide a comprehensive response with the following sections:
1. **Product Overview** - Brief summary and value proposition
2. **User Stories** - At least 5 detailed user stories with acceptance criteria
3. **Technical Specifications** - High-level technical requirements
4. **Feature Breakdown** - Core features with descriptions
5. **Non-functional Requirements** - Performance, security, usability requirements

Format the response in clear markdown with proper headings and bullet points.`

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 2000,
        temperature: 0.7,
      })

      const requirements = response.choices[0]?.message?.content || 'No requirements generated.'
      setGeneratedRequirements(requirements)

      // Log AI request
      dispatch({
        type: 'LOG_AI_REQUEST',
        payload: {
          requestId: Date.now().toString(),
          userId: state.user.userId,
          prompt: idea,
          response: requirements,
          timestamp: new Date().toISOString(),
          type: 'requirements_generation'
        }
      })

    } catch (error) {
      console.error('Error generating requirements:', error)
      setGeneratedRequirements(`# Demo Requirements for: ${idea}

## Product Overview
This is a demo of the AI Requirements Generator. In a real implementation, this would connect to OpenAI's API to generate detailed product requirements.

## User Stories
- **As a user**, I want to easily access the main features so that I can accomplish my goals efficiently
- **As a developer**, I want clear technical specifications so that I can implement the features correctly
- **As a product manager**, I want comprehensive requirements so that I can plan the development roadmap

## Technical Specifications
- Modern web application architecture
- Responsive design for mobile and desktop
- API integration capabilities
- User authentication and authorization

## Feature Breakdown
1. **Core Feature 1** - Primary functionality that delivers main value
2. **Core Feature 2** - Supporting feature that enhances user experience
3. **Core Feature 3** - Advanced feature for power users

## Non-functional Requirements
- **Performance**: Load times under 3 seconds
- **Security**: Industry-standard authentication and data protection
- **Usability**: Intuitive interface with minimal learning curve`)
    } finally {
      setIsGenerating(false)
    }
  }

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">AI Requirements Generator</h1>
        <p className="mt-2 text-text-secondary">
          Transform your product ideas into detailed specifications with AI assistance.
        </p>
      </div>

      {/* Input Section */}
      <div className="card p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Lightbulb className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-semibold text-text-primary">Product Idea</h2>
        </div>
        
        <div className="space-y-4">
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Describe your product idea here... For example: 'A mobile app that helps people track their daily water intake with smart reminders and social challenges'"
            className="input w-full h-32 resize-none"
            disabled={isGenerating}
          />
          
          <button
            onClick={generateRequirements}
            disabled={!idea.trim() || isGenerating}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
          >
            {isGenerating ? (
              <>
                <Loader className="w-4 h-4 mr-2 animate-spin" />
                Generating Requirements...
              </>
            ) : (
              <>
                <Bot className="w-4 h-4 mr-2" />
                Generate Requirements
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Requirements */}
      {generatedRequirements && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold text-text-primary">Generated Requirements</h2>
            </div>
            <button className="btn-secondary">
              <Plus className="w-4 h-4 mr-2" />
              Save to Project
            </button>
          </div>

          <div className="prose prose-invert max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="text-2xl font-bold text-text-primary mb-4 border-b border-gray-700 pb-2">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-xl font-semibold text-text-primary mb-3 mt-6">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-lg font-medium text-text-primary mb-2 mt-4">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="text-text-secondary mb-3 leading-relaxed">
                    {children}
                  </p>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc list-inside text-text-secondary space-y-1 mb-4">
                    {children}
                  </ul>
                ),
                li: ({ children }) => (
                  <li className="leading-relaxed">{children}</li>
                ),
                strong: ({ children }) => (
                  <strong className="text-text-primary font-semibold">{children}</strong>
                ),
              }}
            >
              {generatedRequirements}
            </ReactMarkdown>
          </div>
        </div>
      )}

      {/* Recent Generations */}
      {state.aiRequestLog.filter(log => log.type === 'requirements_generation').length > 0 && (
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Generations</h2>
          <div className="space-y-3">
            {state.aiRequestLog
              .filter(log => log.type === 'requirements_generation')
              .slice(-5)
              .reverse()
              .map((log, index) => (
                <div key={log.requestId} className="border rounded-md p-4">
                  <button
                    onClick={() => toggleSection(log.requestId)}
                    className="flex items-center justify-between w-full text-left"
                  >
                    <div>
                      <p className="text-text-primary font-medium truncate">{log.prompt}</p>
                      <p className="text-text-secondary text-sm">
                        {new Date(log.timestamp).toLocaleDateString()} at{' '}
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                    {expandedSections[log.requestId] ? (
                      <ChevronDown className="w-5 h-5 text-text-secondary" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-text-secondary" />
                    )}
                  </button>
                  
                  {expandedSections[log.requestId] && (
                    <div className="mt-4 pt-4 border-t">
                      <ReactMarkdown className="prose prose-sm prose-invert max-w-none">
                        {log.response}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}