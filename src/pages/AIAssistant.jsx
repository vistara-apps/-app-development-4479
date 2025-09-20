import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { OpenAI } from 'openai'
import { 
  Bot, 
  Send, 
  Code, 
  Bug, 
  List, 
  Lightbulb,
  Loader,
  Copy,
  CheckCircle
} from 'lucide-react'
import ReactMarkdown from 'react-markdown'

export default function AIAssistant() {
  const { state, dispatch } = useAppContext()
  const [messages, setMessages] = useState([
    {
      id: '1',
      type: 'assistant',
      content: "Hi! I'm your AI development assistant. I can help you with:\n\n• **Code Generation** - Write functions, components, and snippets\n• **Bug Fixing** - Identify and suggest fixes for issues\n• **Task Breakdown** - Split complex features into manageable tasks\n• **Architecture Advice** - Design patterns and best practices\n\nWhat would you like help with today?",
      timestamp: new Date().toISOString()
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [assistantMode, setAssistantMode] = useState('general')
  const [copiedId, setCopiedId] = useState(null)

  const assistantModes = [
    { id: 'general', name: 'General Help', icon: Bot },
    { id: 'code', name: 'Code Generation', icon: Code },
    { id: 'debug', name: 'Bug Fixing', icon: Bug },
    { id: 'breakdown', name: 'Task Breakdown', icon: List }
  ]

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date().toISOString()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const openai = new OpenAI({
        apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
        baseURL: "https://openrouter.ai/api/v1",
        dangerouslyAllowBrowser: true,
      })

      const systemPrompt = getSystemPrompt(assistantMode)
      const contextPrompt = getContextPrompt()

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: contextPrompt + '\n\n' + input }
        ],
        max_tokens: 1500,
        temperature: 0.7,
      })

      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: response.choices[0]?.message?.content || 'Sorry, I couldn\'t generate a response.',
        timestamp: new Date().toISOString()
      }

      setMessages(prev => [...prev, assistantMessage])

      // Log AI request
      dispatch({
        type: 'LOG_AI_REQUEST',
        payload: {
          requestId: Date.now().toString(),
          userId: state.user.userId,
          prompt: input,
          response: assistantMessage.content,
          timestamp: new Date().toISOString(),
          type: `ai_assistant_${assistantMode}`
        }
      })

    } catch (error) {
      console.error('Error sending message:', error)
      
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: getDemoResponse(assistantMode, input),
        timestamp: new Date().toISOString()
      }

      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const getSystemPrompt = (mode) => {
    switch (mode) {
      case 'code':
        return "You are a senior software developer assistant. Help users write clean, efficient code. Provide complete, working examples with explanations. Focus on React, JavaScript, and modern web development practices."
      case 'debug':
        return "You are a debugging expert. Help users identify and fix bugs in their code. Analyze the problem, explain the likely cause, and provide clear solutions with code examples."
      case 'breakdown':
        return "You are a project management assistant. Help users break down complex features into manageable tasks. Create detailed task lists with acceptance criteria and time estimates."
      default:
        return "You are a helpful AI assistant for product development. Provide clear, actionable advice for building and managing software products."
    }
  }

  const getContextPrompt = () => {
    return `Current project context:
- Project: ${state.currentProject?.name || 'No project selected'}
- Description: ${state.currentProject?.description || 'N/A'}
- Active tasks: ${state.tasks.filter(t => t.status !== 'completed').length}
- User: ${state.user.name} (${state.user.subscriptionPlan} plan)`
  }

  const getDemoResponse = (mode, input) => {
    switch (mode) {
      case 'code':
        return `# Code Generation Example

Based on your request, here's a React component example:

\`\`\`jsx
import React, { useState } from 'react'

function TaskCard({ task, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  
  const handleStatusChange = (newStatus) => {
    onUpdate(task.id, { status: newStatus })
  }
  
  return (
    <div className="card p-4">
      <h3 className="font-semibold">{task.title}</h3>
      <p className="text-secondary">{task.description}</p>
      <select 
        value={task.status}
        onChange={(e) => handleStatusChange(e.target.value)}
      >
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>
    </div>
  )
}

export default TaskCard
\`\`\`

This component provides a reusable task card with status management functionality.`

      case 'debug':
        return `# Bug Analysis

Common issues to check:

1. **State Updates**: Make sure you're using the state setter function correctly
2. **Dependencies**: Check if all dependencies are included in useEffect arrays
3. **Key Props**: Ensure list items have unique keys
4. **Event Handlers**: Verify event handlers are bound correctly

**Quick Fix Checklist:**
- [ ] Check console for error messages
- [ ] Verify prop types and data structure
- [ ] Test with minimal reproduction case
- [ ] Review recent changes that might have introduced the bug

Would you like me to analyze specific code that's causing issues?`

      case 'breakdown':
        return `# Task Breakdown: ${input}

## Epic Overview
Breaking down this feature into manageable development tasks:

## Tasks

### 1. Setup & Planning (2 hours)
- [ ] Create project structure
- [ ] Define component hierarchy
- [ ] Set up required dependencies

### 2. Core Implementation (5 hours)
- [ ] Build main component skeleton
- [ ] Implement core functionality
- [ ] Add state management

### 3. UI & Styling (3 hours)
- [ ] Design component layout
- [ ] Add responsive styling
- [ ] Implement interactions

### 4. Testing & Polish (2 hours)
- [ ] Write unit tests
- [ ] Test edge cases
- [ ] Performance optimization

**Total Estimate: 12 hours**

Each task includes acceptance criteria and can be worked on independently.`

      default:
        return `# AI Assistant Response

I understand you're looking for help with: "${input}"

This is a demo response. In a real implementation, I would provide specific guidance based on:

- Your current project context
- Best practices for your tech stack
- Actionable next steps
- Code examples when relevant

The AI assistant can help with:
- Code generation and review
- Architecture decisions
- Task planning and breakdown
- Debugging and troubleshooting

Would you like to try one of the specialized modes (Code, Debug, or Breakdown) for more targeted assistance?`
    }
  }

  const copyToClipboard = async (content, messageId) => {
    try {
      await navigator.clipboard.writeText(content)
      setCopiedId(messageId)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      sendMessage()
    }
  }

  return (
    <div className="flex flex-col h-full animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-text-primary">AI Dev Assistant</h1>
        <p className="mt-2 text-text-secondary">
          Get instant help with code generation, debugging, and task planning.
        </p>
      </div>

      {/* Assistant Mode Selector */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {assistantModes.map((mode) => {
          const Icon = mode.icon
          return (
            <button
              key={mode.id}
              onClick={() => setAssistantMode(mode.id)}
              className={`p-3 rounded-md border transition-colors text-left ${
                assistantMode === mode.id
                  ? 'bg-primary/10 border-primary text-primary'
                  : 'bg-surface border-gray-700 text-text-secondary hover:text-text-primary hover:bg-surface/80'
              }`}
            >
              <Icon className="w-5 h-5 mb-2" />
              <p className="font-medium text-sm">{mode.name}</p>
            </button>
          )
        })}
      </div>

      {/* Chat Messages */}
      <div className="flex-1 card p-6 mb-4 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-3xl p-4 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-surface border'
                }`}
              >
                {message.type === 'assistant' && (
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Bot className="w-4 h-4 text-accent" />
                      <span className="text-sm font-medium text-text-primary">AI Assistant</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(message.content, message.id)}
                      className="text-text-secondary hover:text-text-primary"
                    >
                      {copiedId === message.id ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                )}
                
                <div className={`prose prose-sm max-w-none ${
                  message.type === 'user' ? 'prose-invert' : 'prose-invert'
                }`}>
                  <ReactMarkdown
                    components={{
                      code: ({ children, className }) => {
                        const isBlock = className?.includes('language-')
                        return isBlock ? (
                          <code className="block bg-bg p-3 rounded border overflow-x-auto text-sm">
                            {children}
                          </code>
                        ) : (
                          <code className="bg-bg px-1 py-0.5 rounded text-accent text-sm">
                            {children}
                          </code>
                        )
                      },
                      pre: ({ children }) => (
                        <pre className="bg-bg p-4 rounded border overflow-x-auto">
                          {children}
                        </pre>
                      ),
                    }}
                  >
                    {message.content}
                  </ReactMarkdown>
                </div>
                
                <div className="mt-2 text-xs text-text-secondary">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-surface border p-4 rounded-lg max-w-xs">
                <div className="flex items-center space-x-2">
                  <Loader className="w-4 h-4 animate-spin text-accent" />
                  <span className="text-text-secondary">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t pt-4">
          <div className="flex space-x-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder={`Ask for help with ${assistantModes.find(m => m.id === assistantMode)?.name.toLowerCase()}... (Cmd/Ctrl + Enter to send)`}
              className="flex-1 input resize-none h-16"
              disabled={isLoading}
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || isLoading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed self-end"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          
          <div className="mt-2 text-xs text-text-secondary">
            Current mode: <span className="text-primary font-medium">
              {assistantModes.find(m => m.id === assistantMode)?.name}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={() => {
            setInput("Help me create a React component for displaying a task card with status updates")
            setAssistantMode('code')
          }}
          className="card p-3 text-left hover:bg-surface/80 transition-colors"
        >
          <Code className="w-5 h-5 text-primary mb-2" />
          <p className="font-medium text-text-primary text-sm">Generate Component</p>
          <p className="text-text-secondary text-xs">Create a React component</p>
        </button>

        <button
          onClick={() => {
            setInput("My React component isn't re-rendering when state changes. What could be wrong?")
            setAssistantMode('debug')
          }}
          className="card p-3 text-left hover:bg-surface/80 transition-colors"
        >
          <Bug className="w-5 h-5 text-red-400 mb-2" />
          <p className="font-medium text-text-primary text-sm">Debug Issue</p>
          <p className="text-text-secondary text-xs">Fix rendering problems</p>
        </button>

        <button
          onClick={() => {
            setInput("Break down the task 'Implement user authentication system' into smaller development tasks")
            setAssistantMode('breakdown')
          }}
          className="card p-3 text-left hover:bg-surface/80 transition-colors"
        >
          <List className="w-5 h-5 text-accent mb-2" />
          <p className="font-medium text-text-primary text-sm">Break Down Task</p>
          <p className="text-text-secondary text-xs">Plan development steps</p>
        </button>
      </div>
    </div>
  )
}