'use client'

import { useState, useEffect } from 'react'
import { Plus, X, Trash2, Bell, BellOff } from 'lucide-react'
import { format } from 'date-fns'

interface Reminder {
  id: string
  title: string
  description: string
  datetime: string
  completed: boolean
  createdAt: string
}

export default function Reminders() {
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({ title: '', description: '', datetime: '' })

  useEffect(() => {
    const saved = localStorage.getItem('reminders')
    if (saved) setReminders(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('reminders', JSON.stringify(reminders))
  }, [reminders])

  const handleAdd = () => {
    if (!formData.title.trim() || !formData.datetime) return

    const newReminder: Reminder = {
      id: Date.now().toString(),
      ...formData,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setReminders([newReminder, ...reminders])
    setIsModalOpen(false)
    setFormData({ title: '', description: '', datetime: '' })
  }

  const toggleComplete = (id: string) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, completed: !r.completed } : r))
  }

  const handleDelete = (id: string) => {
    setReminders(reminders.filter(r => r.id !== id))
  }

  const activeReminders = reminders.filter(r => !r.completed).sort((a, b) =>
    new Date(a.datetime).getTime() - new Date(b.datetime).getTime()
  )
  const completedReminders = reminders.filter(r => r.completed)

  const isOverdue = (datetime: string) => new Date(datetime) < new Date()

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Reminders</h1>
        <p className="text-sm text-gray-500">
          {activeReminders.length} active • {completedReminders.length} completed
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {activeReminders.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">Upcoming</h2>
            <div className="space-y-3">
              {activeReminders.map(reminder => (
                <div
                  key={reminder.id}
                  className={`bg-white rounded-xl p-4 shadow-sm border-l-4 ${
                    isOverdue(reminder.datetime) ? 'border-red-500' : 'border-orange-500'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleComplete(reminder.id)}
                      className="mt-1 flex-shrink-0"
                    >
                      <Bell className={`w-6 h-6 transition ${
                        isOverdue(reminder.datetime) ? 'text-red-500' : 'text-orange-500'
                      }`} />
                    </button>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800">{reminder.title}</h3>
                      {reminder.description && (
                        <p className="text-sm text-gray-600 mt-1">{reminder.description}</p>
                      )}
                      <div className="flex flex-col gap-1 mt-2">
                        <span className={`text-xs font-medium ${
                          isOverdue(reminder.datetime) ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {format(new Date(reminder.datetime), 'MMM d, yyyy • h:mm a')}
                        </span>
                        {isOverdue(reminder.datetime) && (
                          <span className="text-xs text-red-600 font-medium">Overdue</span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(reminder.id)}
                      className="p-1.5 hover:bg-red-50 rounded-lg transition flex-shrink-0"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {completedReminders.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">Completed</h2>
            <div className="space-y-3">
              {completedReminders.map(reminder => (
                <div
                  key={reminder.id}
                  className="bg-gray-50 rounded-xl p-4 shadow-sm border border-gray-200"
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleComplete(reminder.id)}
                      className="mt-1 flex-shrink-0"
                    >
                      <BellOff className="w-6 h-6 text-gray-400" />
                    </button>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-500 line-through">{reminder.title}</h3>
                      {reminder.description && (
                        <p className="text-sm text-gray-400 mt-1 line-through">{reminder.description}</p>
                      )}
                      <span className="text-xs text-gray-400 mt-2 block">
                        {format(new Date(reminder.datetime), 'MMM d, yyyy • h:mm a')}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDelete(reminder.id)}
                      className="p-1.5 hover:bg-red-50 rounded-lg transition flex-shrink-0"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {reminders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No reminders yet. Add one to get started!</p>
          </div>
        )}
      </div>

      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-indigo-700 transition z-10"
      >
        <Plus className="w-6 h-6" />
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50">
          <div className="bg-white rounded-t-3xl w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">New Reminder</h2>
                <button
                  onClick={() => {
                    setIsModalOpen(false)
                    setFormData({ title: '', description: '', datetime: '' })
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Reminder title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <textarea
                  placeholder="Description (optional)"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[100px]"
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date & Time</label>
                  <input
                    type="datetime-local"
                    value={formData.datetime}
                    onChange={(e) => setFormData({ ...formData, datetime: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <button
                  onClick={handleAdd}
                  className="w-full py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition"
                >
                  Add Reminder
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
