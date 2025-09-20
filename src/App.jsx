import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppContextProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import Requirements from './pages/Requirements'
import Roadmap from './pages/Roadmap'
import Tasks from './pages/Tasks'
import Documentation from './pages/Documentation'
import AIAssistant from './pages/AIAssistant'

function App() {
  return (
    <AppContextProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/requirements" element={<Requirements />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/documentation" element={<Documentation />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
        </Routes>
      </AppShell>
    </AppContextProvider>
  )
}

export default App