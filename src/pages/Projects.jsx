import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { 
  Plus, 
  Search, 
  Calendar, 
  Users, 
  Settings,
  FolderOpen,
  Clock,
  CheckCircle
} from 'lucide-react'

export default function Projects() {
  const { state, dispatch } = useAppContext()
  const [showNewProjectForm, setShowNewProjectForm] = useState(false)
  const [newProject, setNewProject] = useState({
    name: '',
    description: ''
  })

  const handleCreateProject = () => {
    if (!newProject.name.trim()) return

    const project = {
      projectId: Date.now().toString(),
      userId: state.user.userId,
      name: newProject.name,
      description: newProject.description,
      createdAt: new Date().toISOString()
    }

    dispatch({ type: 'ADD_PROJECT', payload: project })
    setNewProject({ name: '', description: '' })
    setShowNewProjectForm(false)
  }

  const setCurrentProject = (project) => {
    dispatch({ type: 'SET_CURRENT_PROJECT', payload: project })
  }

  const getProjectStats = (projectId) => {
    const projectTasks = state.tasks.filter(t => t.projectId === projectId)
    return {
      total: projectTasks.length,
      completed: projectTasks.filter(t => t.status === 'completed').length,
      inProgress: projectTasks.filter(t => t.status === 'in-progress').length
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Projects</h1>
          <p className="mt-2 text-text-secondary">
            Manage your product development projects and switch between them.
          </p>
        </div>
        <button
          onClick={() => setShowNewProjectForm(true)}
          className="mt-4 sm:mt-0 btn-primary inline-flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
        <input
          type="text"
          placeholder="Search projects..."
          className="input pl-10 w-full sm:w-96"
        />
      </div>

      {/* New Project Form */}
      {showNewProjectForm && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Create New Project</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Project name"
              value={newProject.name}
              onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
              className="input w-full"
            />
            <textarea
              placeholder="Project description"
              value={newProject.description}
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
              className="input w-full h-24 resize-none"
            />
            <div className="flex space-x-3">
              <button onClick={handleCreateProject} className="btn-primary">
                Create Project
              </button>
              <button 
                onClick={() => setShowNewProjectForm(false)} 
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {state.projects.map((project) => {
          const stats = getProjectStats(project.projectId)
          const isCurrentProject = state.currentProject?.projectId === project.projectId
          
          return (
            <div
              key={project.projectId}
              className={`card p-6 cursor-pointer transition-all hover:shadow-lg ${
                isCurrentProject ? 'ring-2 ring-primary bg-primary/5' : ''
              }`}
              onClick={() => setCurrentProject(project)}
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-md ${
                    isCurrentProject ? 'bg-primary/10' : 'bg-surface'
                  }`}>
                    <FolderOpen className={`w-5 h-5 ${
                      isCurrentProject ? 'text-primary' : 'text-text-secondary'
                    }`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">{project.name}</h3>
                    {isCurrentProject && (
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                </div>
                <button className="text-text-secondary hover:text-text-primary">
                  <Settings className="w-4 h-4" />
                </button>
              </div>

              {/* Project Description */}
              <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                {project.description || 'No description provided'}
              </p>

              {/* Project Stats */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-lg font-semibold text-text-primary">{stats.total}</p>
                  <p className="text-xs text-text-secondary">Total Tasks</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-accent">{stats.inProgress}</p>
                  <p className="text-xs text-text-secondary">In Progress</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-green-500">{stats.completed}</p>
                  <p className="text-xs text-text-secondary">Completed</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-text-secondary mb-1">
                  <span>Progress</span>
                  <span>{stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%</span>
                </div>
                <div className="w-full bg-bg rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{
                      width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%`
                    }}
                  />
                </div>
              </div>

              {/* Project Footer */}
              <div className="flex items-center justify-between text-xs text-text-secondary">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>Created {new Date(project.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-3 h-3" />
                  <span>1 member</span>
                </div>
              </div>
            </div>
          )
        })}

        {/* Empty State */}
        {state.projects.length === 0 && (
          <div className="col-span-full">
            <div className="card p-12 text-center">
              <FolderOpen className="w-16 h-16 text-text-secondary mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium text-text-primary mb-2">No projects yet</h3>
              <p className="text-text-secondary mb-6">
                Create your first project to start organizing your product development work.
              </p>
              <button
                onClick={() => setShowNewProjectForm(true)}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Project
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      {state.projects.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="card p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-text-primary">{state.projects.length}</p>
              <p className="text-text-secondary text-sm">Total Projects</p>
            </div>
          </div>
          <div className="card p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-accent">
                {state.tasks.filter(t => t.status === 'in-progress').length}
              </p>
              <p className="text-text-secondary text-sm">Active Tasks</p>
            </div>
          </div>
          <div className="card p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-500">
                {state.tasks.filter(t => t.status === 'completed').length}
              </p>
              <p className="text-text-secondary text-sm">Completed Tasks</p>
            </div>
          </div>
          <div className="card p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">
                {state.currentProject ? '1' : '0'}
              </p>
              <p className="text-text-secondary text-sm">Active Project</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}