import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Calendar, 
  User, 
  Flag,
  CheckCircle,
  Circle,
  Clock
} from 'lucide-react'

export default function Tasks() {
  const { state, dispatch } = useAppContext()
  const [showNewTaskForm, setShowNewTaskForm] = useState(false)
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    status: 'todo'
  })

  const filteredTasks = state.tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleCreateTask = () => {
    if (!newTask.title.trim()) return

    const task = {
      taskId: Date.now().toString(),
      projectId: state.currentProject?.projectId || '1',
      milestoneId: '1',
      assigneeId: state.user.userId,
      title: newTask.title,
      description: newTask.description,
      status: newTask.status,
      priority: newTask.priority,
      effortEstimate: 0,
      createdAt: new Date().toISOString(),
      dueDate: newTask.dueDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    }

    dispatch({ type: 'ADD_TASK', payload: task })
    setNewTask({
      title: '',
      description: '',
      priority: 'medium',
      dueDate: '',
      status: 'todo'
    })
    setShowNewTaskForm(false)
  }

  const updateTaskStatus = (taskId, newStatus) => {
    const task = state.tasks.find(t => t.taskId === taskId)
    if (task) {
      dispatch({
        type: 'UPDATE_TASK',
        payload: { ...task, status: newStatus }
      })
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'in-progress':
        return <Clock className="w-5 h-5 text-accent" />
      default:
        return <Circle className="w-5 h-5 text-text-secondary" />
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-400 bg-red-400/10'
      case 'medium':
        return 'text-yellow-400 bg-yellow-400/10'
      case 'low':
        return 'text-green-400 bg-green-400/10'
      default:
        return 'text-text-secondary bg-text-secondary/10'
    }
  }

  const tasksByStatus = {
    todo: filteredTasks.filter(t => t.status === 'todo'),
    'in-progress': filteredTasks.filter(t => t.status === 'in-progress'),
    completed: filteredTasks.filter(t => t.status === 'completed')
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Tasks</h1>
          <p className="mt-2 text-text-secondary">
            Manage and track your development tasks efficiently.
          </p>
        </div>
        <button
          onClick={() => setShowNewTaskForm(true)}
          className="mt-4 sm:mt-0 btn-primary inline-flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Task
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10 w-full"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="input w-full sm:w-auto"
        >
          <option value="all">All Status</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* New Task Form */}
      {showNewTaskForm && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Create New Task</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Task title"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              className="input w-full"
            />
            <textarea
              placeholder="Task description"
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
              className="input w-full h-24 resize-none"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                value={newTask.priority}
                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                className="input"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
              <input
                type="date"
                value={newTask.dueDate}
                onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                className="input"
              />
            </div>
            <div className="flex space-x-3">
              <button onClick={handleCreateTask} className="btn-primary">
                Create Task
              </button>
              <button 
                onClick={() => setShowNewTaskForm(false)} 
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Kanban Board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {Object.entries(tasksByStatus).map(([status, tasks]) => (
          <div key={status} className="card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text-primary capitalize">
                {status.replace('-', ' ')} ({tasks.length})
              </h3>
              <div className={`w-3 h-3 rounded-full ${
                status === 'todo' ? 'bg-text-secondary' :
                status === 'in-progress' ? 'bg-accent' : 'bg-green-500'
              }`} />
            </div>
            
            <div className="space-y-3">
              {tasks.map((task) => (
                <div key={task.taskId} className="bg-bg border rounded-md p-4 hover:bg-bg/80 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <button
                      onClick={() => {
                        const nextStatus = 
                          task.status === 'todo' ? 'in-progress' :
                          task.status === 'in-progress' ? 'completed' : 'todo'
                        updateTaskStatus(task.taskId, nextStatus)
                      }}
                      className="mr-2 mt-1"
                    >
                      {getStatusIcon(task.status)}
                    </button>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-text-primary truncate">{task.title}</h4>
                      {task.description && (
                        <p className="text-text-secondary text-sm mt-1 line-clamp-2">
                          {task.description}
                        </p>
                      )}
                    </div>
                    <button className="text-text-secondary hover:text-text-primary ml-2">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs">
                    <span className={`px-2 py-1 rounded-full ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                    <div className="flex items-center text-text-secondary">
                      <Calendar className="w-3 h-3 mr-1" />
                      {new Date(task.dueDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
              
              {tasks.length === 0 && (
                <div className="text-center py-8 text-text-secondary">
                  <Circle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No tasks in {status.replace('-', ' ')}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Task Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-text-primary">{tasksByStatus.todo.length}</p>
            <p className="text-text-secondary text-sm">To Do</p>
          </div>
        </div>
        <div className="card p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">{tasksByStatus['in-progress'].length}</p>
            <p className="text-text-secondary text-sm">In Progress</p>
          </div>
        </div>
        <div className="card p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-500">{tasksByStatus.completed.length}</p>
            <p className="text-text-secondary text-sm">Completed</p>
          </div>
        </div>
      </div>
    </div>
  )
}