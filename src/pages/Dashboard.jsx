import React from 'react'
import { Link } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { 
  Plus, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  FileText,
  Bot,
  Map
} from 'lucide-react'

export default function Dashboard() {
  const { state } = useAppContext()
  const { projects, tasks, currentProject } = state

  const stats = {
    totalProjects: projects.length,
    activeTasks: tasks.filter(t => t.status !== 'completed').length,
    completedTasks: tasks.filter(t => t.status === 'completed').length,
    aiCreditsUsed: state.aiRequestLog.length
  }

  const recentTasks = tasks.slice(0, 5)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="mt-2 text-text-secondary">
            Welcome back! Here's what's happening with your projects.
          </p>
        </div>
        <Link to="/projects" className="mt-4 sm:mt-0 btn-primary inline-flex items-center">
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-primary/10 rounded-md">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text-secondary">Total Projects</p>
              <p className="text-2xl font-semibold text-text-primary">{stats.totalProjects}</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-accent/10 rounded-md">
              <Clock className="w-6 h-6 text-accent" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text-secondary">Active Tasks</p>
              <p className="text-2xl font-semibold text-text-primary">{stats.activeTasks}</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-500/10 rounded-md">
              <CheckCircle className="w-6 h-6 text-green-500" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text-secondary">Completed</p>
              <p className="text-2xl font-semibold text-text-primary">{stats.completedTasks}</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-500/10 rounded-md">
              <Bot className="w-6 h-6 text-purple-500" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text-secondary">AI Credits Used</p>
              <p className="text-2xl font-semibold text-text-primary">{stats.aiCreditsUsed}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Current Project */}
      {currentProject && (
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Current Project</h2>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-medium text-text-primary">{currentProject.name}</h3>
              <p className="text-text-secondary mt-1">{currentProject.description}</p>
            </div>
            <div className="mt-4 sm:mt-0 flex space-x-2">
              <Link to="/requirements" className="btn-secondary">
                <FileText className="w-4 h-4 mr-2" />
                Requirements
              </Link>
              <Link to="/roadmap" className="btn-primary">
                <Map className="w-4 h-4 mr-2" />
                Roadmap
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Link to="/requirements" className="card p-6 hover:bg-surface/80 transition-colors group">
          <div className="flex items-center">
            <div className="p-3 bg-primary/10 rounded-md group-hover:bg-primary/20 transition-colors">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-text-primary">Generate Requirements</h3>
              <p className="text-text-secondary text-sm mt-1">
                Turn ideas into detailed specifications with AI
              </p>
            </div>
          </div>
        </Link>

        <Link to="/ai-assistant" className="card p-6 hover:bg-surface/80 transition-colors group">
          <div className="flex items-center">
            <div className="p-3 bg-accent/10 rounded-md group-hover:bg-accent/20 transition-colors">
              <Bot className="w-6 h-6 text-accent" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-text-primary">AI Assistant</h3>
              <p className="text-text-secondary text-sm mt-1">
                Get code help and task breakdowns
              </p>
            </div>
          </div>
        </Link>

        <Link to="/tasks" className="card p-6 hover:bg-surface/80 transition-colors group">
          <div className="flex items-center">
            <div className="p-3 bg-purple-500/10 rounded-md group-hover:bg-purple-500/20 transition-colors">
              <CheckCircle className="w-6 h-6 text-purple-500" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-text-primary">Manage Tasks</h3>
              <p className="text-text-secondary text-sm mt-1">
                Organize and prioritize your work
              </p>
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Tasks */}
      {recentTasks.length > 0 && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Recent Tasks</h2>
            <Link to="/tasks" className="text-primary hover:text-primary/80 text-sm font-medium">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {recentTasks.map((task) => (
              <div key={task.taskId} className="flex items-center justify-between py-3 border-b border-gray-700 last:border-b-0">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    task.status === 'completed' ? 'bg-green-500' :
                    task.status === 'in-progress' ? 'bg-accent' : 'bg-text-secondary'
                  }`} />
                  <div>
                    <p className="text-text-primary font-medium">{task.title}</p>
                    <p className="text-text-secondary text-sm">
                      Due {new Date(task.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  task.priority === 'high' ? 'bg-red-500/10 text-red-400' :
                  task.priority === 'medium' ? 'bg-yellow-500/10 text-yellow-400' :
                  'bg-green-500/10 text-green-400'
                }`}>
                  {task.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}