import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { 
  Plus, 
  Search, 
  BookOpen, 
  Edit, 
  Save, 
  X,
  FileText,
  Clock,
  User
} from 'lucide-react'
import ReactMarkdown from 'react-markdown'

export default function Documentation() {
  const { state, dispatch } = useAppContext()
  const [showNewDoc, setShowNewDoc] = useState(false)
  const [selectedDoc, setSelectedDoc] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState('')
  const [newDoc, setNewDoc] = useState({
    title: '',
    content: ''
  })

  // Demo documents
  const documents = [
    {
      documentId: '1',
      projectId: '1',
      title: 'Product Requirements Document',
      content: `# DevFlow AI - Product Requirements Document

## Overview
DevFlow AI is an AI-powered product development co-pilot designed to streamline the product development process for solo builders and small teams.

## Core Features

### 1. AI Requirements Generator
- Converts high-level ideas into detailed user stories
- Generates acceptance criteria automatically
- Creates technical specifications

### 2. Strategic Roadmap Visualizer
- Visual timeline representation
- Drag-and-drop milestone management
- Progress tracking and analytics

### 3. AI Dev Assistant
- Code generation assistance
- Bug identification and suggestions
- Task breakdown automation

## Technical Architecture
- Frontend: React + Vite
- Styling: Tailwind CSS
- AI Integration: OpenAI API
- State Management: React Context

## Success Metrics
- User engagement with AI features
- Time saved in requirements generation
- Project completion rates`,
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      documentId: '2',
      projectId: '1',
      title: 'API Documentation',
      content: `# DevFlow AI - API Documentation

## Authentication
All API requests require authentication using Bearer tokens.

\`\`\`
Authorization: Bearer YOUR_API_TOKEN
\`\`\`

## Endpoints

### Projects
- \`GET /api/projects\` - List all projects
- \`POST /api/projects\` - Create new project
- \`PUT /api/projects/:id\` - Update project
- \`DELETE /api/projects/:id\` - Delete project

### Tasks
- \`GET /api/tasks\` - List tasks
- \`POST /api/tasks\` - Create new task
- \`PUT /api/tasks/:id\` - Update task status

### AI Services
- \`POST /api/ai/requirements\` - Generate requirements
- \`POST /api/ai/code-assist\` - Get code assistance

## Rate Limits
- 100 requests per minute for regular endpoints
- 10 requests per minute for AI endpoints`,
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    }
  ]

  const handleCreateDoc = () => {
    if (!newDoc.title.trim()) return

    const doc = {
      documentId: Date.now().toString(),
      projectId: state.currentProject?.projectId || '1',
      title: newDoc.title,
      content: newDoc.content || '# ' + newDoc.title + '\n\nStart writing your documentation here...',
      createdAt: new Date().toISOString()
    }

    dispatch({ type: 'ADD_DOCUMENT', payload: doc })
    setNewDoc({ title: '', content: '' })
    setShowNewDoc(false)
  }

  const handleEditDoc = (doc) => {
    setSelectedDoc(doc)
    setEditContent(doc.content)
    setIsEditing(true)
  }

  const handleSaveEdit = () => {
    if (selectedDoc) {
      // In a real app, this would update the document
      console.log('Saving document:', selectedDoc.documentId, editContent)
      setIsEditing(false)
      setEditContent('')
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Documentation</h1>
          <p className="mt-2 text-text-secondary">
            Create and manage collaborative documentation for your projects.
          </p>
        </div>
        <button
          onClick={() => setShowNewDoc(true)}
          className="mt-4 sm:mt-0 btn-primary inline-flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Document
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
        <input
          type="text"
          placeholder="Search documents..."
          className="input pl-10 w-full sm:w-96"
        />
      </div>

      {/* New Document Form */}
      {showNewDoc && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Create New Document</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Document title"
              value={newDoc.title}
              onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })}
              className="input w-full"
            />
            <textarea
              placeholder="Initial content (optional)"
              value={newDoc.content}
              onChange={(e) => setNewDoc({ ...newDoc, content: e.target.value })}
              className="input w-full h-32 resize-none"
            />
            <div className="flex space-x-3">
              <button onClick={handleCreateDoc} className="btn-primary">
                Create Document
              </button>
              <button 
                onClick={() => setShowNewDoc(false)} 
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Document List */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-lg font-semibold text-text-primary">Documents</h2>
          
          {documents.map((doc) => (
            <div
              key={doc.documentId}
              className={`card p-4 cursor-pointer transition-all hover:bg-surface/80 ${
                selectedDoc?.documentId === doc.documentId ? 'ring-2 ring-primary bg-primary/5' : ''
              }`}
              onClick={() => setSelectedDoc(doc)}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-text-primary truncate">{doc.title}</h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleEditDoc(doc)
                  }}
                  className="text-text-secondary hover:text-text-primary"
                >
                  <Edit className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex items-center space-x-4 text-xs text-text-secondary">
                <div className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{new Date(doc.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <User className="w-3 h-3" />
                  <span>You</span>
                </div>
              </div>
            </div>
          ))}

          {documents.length === 0 && (
            <div className="card p-8 text-center">
              <BookOpen className="w-12 h-12 text-text-secondary mx-auto mb-3 opacity-50" />
              <h3 className="font-medium text-text-primary mb-2">No documents yet</h3>
              <p className="text-text-secondary text-sm mb-4">
                Create your first document to start building your knowledge base.
              </p>
              <button
                onClick={() => setShowNewDoc(true)}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Document
              </button>
            </div>
          )}
        </div>

        {/* Document Viewer/Editor */}
        <div className="lg:col-span-8">
          {selectedDoc ? (
            <div className="card p-6 h-full">
              {/* Document Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b">
                <div>
                  <h2 className="text-2xl font-semibold text-text-primary">{selectedDoc.title}</h2>
                  <p className="text-text-secondary text-sm mt-1">
                    Last updated {new Date(selectedDoc.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex space-x-2">
                  {isEditing ? (
                    <>
                      <button onClick={handleSaveEdit} className="btn-primary">
                        <Save className="w-4 h-4 mr-2" />
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setIsEditing(false)
                          setEditContent('')
                        }}
                        className="btn-secondary"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => handleEditDoc(selectedDoc)}
                      className="btn-secondary"
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </button>
                  )}
                </div>
              </div>

              {/* Document Content */}
              {isEditing ? (
                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="input w-full h-96 resize-none font-mono text-sm"
                  placeholder="Write your documentation in Markdown..."
                />
              ) : (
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
                      ol: ({ children }) => (
                        <ol className="list-decimal list-inside text-text-secondary space-y-1 mb-4">
                          {children}
                        </ol>
                      ),
                      li: ({ children }) => (
                        <li className="leading-relaxed">{children}</li>
                      ),
                      code: ({ children }) => (
                        <code className="bg-surface px-1 py-0.5 rounded text-accent text-sm">
                          {children}
                        </code>
                      ),
                      pre: ({ children }) => (
                        <pre className="bg-surface p-4 rounded-md overflow-x-auto mb-4">
                          {children}
                        </pre>
                      ),
                      strong: ({ children }) => (
                        <strong className="text-text-primary font-semibold">{children}</strong>
                      ),
                    }}
                  >
                    {selectedDoc.content}
                  </ReactMarkdown>
                </div>
              )}
            </div>
          ) : (
            <div className="card p-12 text-center h-full flex items-center justify-center">
              <div>
                <FileText className="w-16 h-16 text-text-secondary mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium text-text-primary mb-2">Select a document</h3>
                <p className="text-text-secondary">
                  Choose a document from the list to view or edit its content.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}