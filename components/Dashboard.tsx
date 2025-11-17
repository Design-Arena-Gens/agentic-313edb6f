'use client'

import { useState, useEffect } from 'react'
import { CheckSquare, StickyNote, Bell, FolderOpen, TrendingUp } from 'lucide-react'

export default function Dashboard() {
  const [stats, setStats] = useState({
    notes: 0,
    todos: 0,
    reminders: 0,
    files: 0,
  })

  useEffect(() => {
    const notes = JSON.parse(localStorage.getItem('notes') || '[]')
    const todos = JSON.parse(localStorage.getItem('todos') || '[]')
    const reminders = JSON.parse(localStorage.getItem('reminders') || '[]')
    const files = JSON.parse(localStorage.getItem('files') || '[]')

    setStats({
      notes: notes.length,
      todos: todos.filter((t: any) => !t.completed).length,
      reminders: reminders.filter((r: any) => !r.completed).length,
      files: files.length,
    })
  }, [])

  const StatCard = ({ icon: Icon, label, value, color }: any) => (
    <div className={`bg-white rounded-2xl p-6 shadow-sm border-l-4 ${color}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <div className={`p-3 rounded-xl bg-gradient-to-br ${color.replace('border-', 'from-')} to-transparent opacity-20`}>
          <Icon className="w-8 h-8" />
        </div>
      </div>
    </div>
  )

  return (
    <div className="p-6 pb-24">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
        <p className="text-gray-500">Here's what's happening today</p>
      </div>

      <div className="space-y-4 mb-8">
        <StatCard
          icon={StickyNote}
          label="Total Notes"
          value={stats.notes}
          color="border-blue-500"
        />
        <StatCard
          icon={CheckSquare}
          label="Active Tasks"
          value={stats.todos}
          color="border-green-500"
        />
        <StatCard
          icon={Bell}
          label="Pending Reminders"
          value={stats.reminders}
          color="border-orange-500"
        />
        <StatCard
          icon={FolderOpen}
          label="Files Stored"
          value={stats.files}
          color="border-purple-500"
        />
      </div>

      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-2">AI Assistant Ready</h3>
            <p className="text-indigo-100 text-sm">
              Tap the chat bubble to get AI-powered insights about your notes, tasks, and files
            </p>
          </div>
          <TrendingUp className="w-8 h-8 opacity-80" />
        </div>
      </div>

      <div className="mt-6 bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Quick Stats</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-sm">Productivity Score</span>
            <span className="font-bold text-green-500">87%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-green-500 h-2 rounded-full" style={{ width: '87%' }}></div>
          </div>
          <div className="flex justify-between items-center pt-2">
            <span className="text-gray-600 text-sm">Tasks Completed Today</span>
            <span className="font-bold text-blue-500">12</span>
          </div>
        </div>
      </div>
    </div>
  )
}
