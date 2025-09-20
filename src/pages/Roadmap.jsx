import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { 
  Plus, 
  Calendar, 
  Target, 
  Zap,
  Clock,
  CheckCircle,
  Circle,
  MoreHorizontal
} from 'lucide-react'

export default function Roadmap() {
  const { state, dispatch } = useAppContext()
  const [viewMode, setViewMode] = useState('timeline')
  const [showNewMilestone, setShowNewMilestone] = useState(false)
  const [newMilestone, setNewMilestone] = useState({
    name: '',
    description: '',
    dueDate: ''
  })

  // Demo milestones data
  const milestones = [
    {
      milestoneId: '1',
      roadmapId: '1',
      name: 'MVP Launch',
      description: 'Core features ready for initial users',
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'in-progress',
      createdAt: new Date().toISOString(),
      tasks: state.tasks.filter(t => t.milestoneId === '1')
    },
    {
      milestoneId: '2',
      roadmapId: '1',
      name: 'AI Enhancement',
      description: 'Advanced AI features and optimizations',
      dueDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'planned',
      createdAt: new Date().toISOString(),
      tasks: []
    },
    {
      milestoneId: '3',
      roadmapId: '1',
      name: 'Team Collaboration',
      description: 'Multi-user features and team management',
      dueDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'planned',
      createdAt: new Date().toISOString(),
      tasks: []
    }
  ]

  const handleCreateMilestone = () => {
    if (!newMilestone.name.trim()) return

    // In a real app, this would dispatch to add milestone
    console.log('Creating milestone:', newMilestone)
    setNewMilestone({ name: '', description: '', dueDate: '' })
    setShowNewMilestone(false)
  }

  const getMilestoneProgress = (milestone) => {
    if (milestone.tasks.length === 0) return 0
    const completed = milestone.tasks.filter(t => t.status === 'completed').length
    return Math.round((completed / milestone.tasks.length) * 100)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500'
      case 'in-progress':
        return 'bg-accent'
      case 'planned':
        return 'bg-text-secondary'
      default:
        return 'bg-text-secondary'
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

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Product Roadmap</h1>
          <p className="mt-2 text-text-secondary">
            Plan and visualize your product development timeline.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-2">
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value)}
            className="input"
          >
            <option value="timeline">Timeline View</option>
            <option value="kanban">Kanban View</option>
          </select>
          <button
            onClick={() => setShowNewMilestone(true)}
            className="btn-primary inline-flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Milestone
          </button>
        </div>
      </div>

      {/* New Milestone Form */}
      {showNewMilestone && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Create New Milestone</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Milestone name"
              value={newMilestone.name}
              onChange={(e) => setNewMilestone({ ...newMilestone, name: e.target.value })}
              className="input w-full"
            />
            <textarea
              placeholder="Milestone description"
              value={newMilestone.description}
              onChange={(e) => setNewMilestone({ ...newMilestone, description: e.target.value })}
              className="input w-full h-24 resize-none"
            />
            <input
              type="date"
              value={newMilestone.dueDate}
              onChange={(e) => setNewMilestone({ ...newMilestone, dueDate: e.target.value })}
              className="input w-full sm:w-auto"
            />
            <div className="flex space-x-3">
              <button onClick={handleCreateMilestone} className="btn-primary">
                Create Milestone
              </button>
              <button 
                onClick={() => setShowNewMilestone(false)} 
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Timeline View */}
      {viewMode === 'timeline' && (
        <div className="space-y-6">
          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-8 bottom-0 w-0.5 bg-surface"></div>
            
            {milestones.map((milestone, index) => {
              const progress = getMilestoneProgress(milestone)
              const isLast = index === milestones.length - 1
              
              return (
                <div key={milestone.milestoneId} className="relative pb-8">
                  {/* Timeline node */}
                  <div className={`absolute left-2 w-4 h-4 rounded-full border-2 border-bg ${getStatusColor(milestone.status)}`}></div>
                  
                  {/* Milestone card */}
                  <div className="ml-12">
                    <div className="card p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          {getStatusIcon(milestone.status)}
                          <div>
                            <h3 className="text-xl font-semibold text-text-primary">{milestone.name}</h3>
                            <p className="text-text-secondary">{milestone.description}</p>
                          </div>
                        </div>
                        <button className="text-text-secondary hover:text-text-primary">
                          <MoreHorizontal className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Milestone details */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2 text-text-secondary">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">
                            Due {new Date(milestone.dueDate).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-text-secondary">
                          <Target className="w-4 h-4" />
                          <span className="text-sm">{milestone.tasks.length} tasks</span>
                        </div>
                        <div className="flex items-center space-x-2 text-text-secondary">
                          <Zap className="w-4 h-4" />
                          <span className="text-sm">{progress}% complete</span>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="mb-4">
                        <div className="flex justify-between text-xs text-text-secondary mb-1">
                          <span>Progress</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="w-full bg-bg rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>

                      {/* Related tasks */}
                      {milestone.tasks.length > 0 && (
                        <div>
                          <h4 className="text-sm font-medium text-text-primary mb-2">Related Tasks</h4>
                          <div className="space-y-2">
                            {milestone.tasks.slice(0, 3).map((task) => (
                              <div key={task.taskId} className="flex items-center space-x-2 text-sm">
                                {getStatusIcon(task.status)}
                                <span className="text-text-secondary truncate">{task.title}</span>
                              </div>
                            ))}
                            {milestone.tasks.length > 3 && (
                              <p className="text-xs text-text-secondary">
                                +{milestone.tasks.length - 3} more tasks
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Kanban View */}
      {viewMode === 'kanban' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {['planned', 'in-progress', 'completed'].map((status) => {
            const statusMilestones = milestones.filter(m => m.status === status)
            
            return (
              <div key={status} className="card p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-text-primary capitalize">
                    {status.replace('-', ' ')} ({statusMilestones.length})
                  </h3>
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(status)}`} />
                </div>
                
                <div className="space-y-3">
                  {statusMilestones.map((milestone) => {
                    const progress = getMilestoneProgress(milestone)
                    
                    return (
                      <div key={milestone.milestoneId} className="bg-bg border rounded-md p-4">
                        <h4 className="font-medium text-text-primary mb-2">{milestone.name}</h4>
                        <p className="text-text-secondary text-sm mb-3 line-clamp-2">
                          {milestone.description}
                        </p>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs text-text-secondary">
                            <span>Progress</span>
                            <span>{progress}%</span>
                          </div>
                          <div className="w-full bg-surface rounded-full h-1.5">
                            <div
                              className="bg-primary h-1.5 rounded-full transition-all"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs text-text-secondary mt-3">
                          <span>{milestone.tasks.length} tasks</span>
                          <span>{new Date(milestone.dueDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    )
                  })}
                  
                  {statusMilestones.length === 0 && (
                    <div className="text-center py-8 text-text-secondary">
                      <Circle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p>No milestones in {status.replace('-', ' ')}</p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Roadmap Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-text-primary">{milestones.length}</p>
            <p className="text-text-secondary text-sm">Total Milestones</p>
          </div>
        </div>
        <div className="card p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">
              {milestones.filter(m => m.status === 'in-progress').length}
            </p>
            <p className="text-text-secondary text-sm">In Progress</p>
          </div>
        </div>
        <div className="card p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-500">
              {milestones.filter(m => m.status === 'completed').length}
            </p>
            <p className="text-text-secondary text-sm">Completed</p>
          </div>
        </div>
        <div className="card p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">
              {Math.round(milestones.reduce((acc, m) => acc + getMilestoneProgress(m), 0) / milestones.length) || 0}%
            </p>
            <p className="text-text-secondary text-sm">Overall Progress</p>
          </div>
        </div>
      </div>
    </div>
  )
}