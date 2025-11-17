'use client'

import { Home, StickyNote, CheckSquare, Bell, FolderOpen } from 'lucide-react'

interface BottomNavProps {
  activeTab: 'dashboard' | 'notes' | 'todos' | 'reminders' | 'files'
  setActiveTab: (tab: 'dashboard' | 'notes' | 'todos' | 'reminders' | 'files') => void
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const NavItem = ({ icon: Icon, label, value }: any) => (
    <button
      onClick={() => setActiveTab(value)}
      className={`flex-1 flex flex-col items-center justify-center py-2 transition ${
        activeTab === value ? 'text-indigo-600' : 'text-gray-400'
      }`}
    >
      <Icon className={`w-6 h-6 mb-1 ${activeTab === value ? 'scale-110' : ''} transition`} />
      <span className="text-xs font-medium">{label}</span>
      {activeTab === value && (
        <div className="absolute bottom-0 w-12 h-1 bg-indigo-600 rounded-t-full" />
      )}
    </button>
  )

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-30">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        <NavItem icon={Home} label="Home" value="dashboard" />
        <NavItem icon={StickyNote} label="Notes" value="notes" />
        <NavItem icon={CheckSquare} label="To-Do" value="todos" />
        <NavItem icon={Bell} label="Reminders" value="reminders" />
        <NavItem icon={FolderOpen} label="Files" value="files" />
      </div>
    </nav>
  )
}
