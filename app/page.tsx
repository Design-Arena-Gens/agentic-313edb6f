'use client'

import { useState, useEffect } from 'react'
import Dashboard from '@/components/Dashboard'
import Notes from '@/components/Notes'
import TodoList from '@/components/TodoList'
import Reminders from '@/components/Reminders'
import FileManager from '@/components/FileManager'
import AIChatBubble from '@/components/AIChatBubble'
import BottomNav from '@/components/BottomNav'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'notes' | 'todos' | 'reminders' | 'files'>('dashboard')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-20">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'notes' && <Notes />}
        {activeTab === 'todos' && <TodoList />}
        {activeTab === 'reminders' && <Reminders />}
        {activeTab === 'files' && <FileManager />}
      </div>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      <AIChatBubble />
    </div>
  )
}
