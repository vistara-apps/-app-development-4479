import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: '1',
    email: 'demo@devflow.ai',
    name: 'Demo User',
    subscriptionPlan: 'pro',
    createdAt: new Date().toISOString()
  },
  currentProject: null,
  projects: [],
  tasks: [],
  roadmaps: [],
  documents: [],
  aiRequestLog: []
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_CURRENT_PROJECT':
      return { ...state, currentProject: action.payload }
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, action.payload] }
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(p => 
          p.projectId === action.payload.projectId ? action.payload : p
        )
      }
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] }
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t => 
          t.taskId === action.payload.taskId ? action.payload : t
        )
      }
    case 'ADD_ROADMAP':
      return { ...state, roadmaps: [...state.roadmaps, action.payload] }
    case 'ADD_DOCUMENT':
      return { ...state, documents: [...state.documents, action.payload] }
    case 'LOG_AI_REQUEST':
      return { ...state, aiRequestLog: [...state.aiRequestLog, action.payload] }
    case 'LOAD_DATA':
      return { ...state, ...action.payload }
    default:
      return state
  }
}

export function AppContextProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load demo data on mount
  useEffect(() => {
    const demoProject = {
      projectId: '1',
      userId: '1',
      name: 'DevFlow AI Platform',
      description: 'AI-powered product development co-pilot',
      createdAt: new Date().toISOString()
    }

    const demoTasks = [
      {
        taskId: '1',
        projectId: '1',
        milestoneId: '1',
        assigneeId: '1',
        title: 'Implement AI Requirements Generator',
        description: 'Build the core AI feature that converts ideas into user stories',
        status: 'in-progress',
        priority: 'high',
        effortEstimate: 8,
        createdAt: new Date().toISOString(),
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        taskId: '2',
        projectId: '1',
        milestoneId: '1',
        assigneeId: '1',
        title: 'Design Roadmap Visualizer',
        description: 'Create interactive roadmap visualization component',
        status: 'todo',
        priority: 'medium',
        effortEstimate: 5,
        createdAt: new Date().toISOString(),
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString()
      }
    ]

    dispatch({ type: 'LOAD_DATA', payload: {
      projects: [demoProject],
      currentProject: demoProject,
      tasks: demoTasks
    }})
  }, [])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppContextProvider')
  }
  return context
}