'use client'

import { useState, useEffect, useRef } from 'react'
import { MessageCircle, X, Send, Sparkles } from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'ai'
  timestamp: string
}

export default function AIChatBubble() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = localStorage.getItem('chatHistory')
    if (saved) {
      setMessages(JSON.parse(saved))
    } else {
      setMessages([{
        id: '1',
        text: "Hi! I'm your AI assistant. I can help you manage your notes, tasks, reminders, and files. Ask me anything!",
        sender: 'ai',
        timestamp: new Date().toISOString(),
      }])
    }
  }, [])

  useEffect(() => {
    if (messages.length > 1) {
      localStorage.setItem('chatHistory', JSON.stringify(messages))
    }
  }, [messages])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const getAIResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase()

    if (msg.includes('note') || msg.includes('notes')) {
      const notes = JSON.parse(localStorage.getItem('notes') || '[]')
      return `You have ${notes.length} note${notes.length !== 1 ? 's' : ''}. ${notes.length > 0 ? `Your most recent note is titled "${notes[0].title}".` : 'Start creating notes to organize your thoughts!'}`
    }

    if (msg.includes('task') || msg.includes('todo') || msg.includes('to-do')) {
      const todos = JSON.parse(localStorage.getItem('todos') || '[]')
      const active = todos.filter((t: any) => !t.completed)
      const completed = todos.filter((t: any) => t.completed)
      return `You have ${active.length} active task${active.length !== 1 ? 's' : ''} and ${completed.length} completed. ${active.length > 0 ? `Your next task is: "${active[0].title}"` : 'Great job! All tasks completed.'}`
    }

    if (msg.includes('reminder') || msg.includes('reminders')) {
      const reminders = JSON.parse(localStorage.getItem('reminders') || '[]')
      const active = reminders.filter((r: any) => !r.completed)
      return `You have ${active.length} active reminder${active.length !== 1 ? 's' : ''}. ${active.length > 0 ? `Your next reminder: "${active[0].title}"` : 'No upcoming reminders.'}`
    }

    if (msg.includes('file') || msg.includes('files')) {
      const files = JSON.parse(localStorage.getItem('files') || '[]')
      return `You have ${files.length} file${files.length !== 1 ? 's' : ''} stored. ${files.length > 0 ? `Latest file: "${files[0].name}"` : 'Start adding files to keep everything organized!'}`
    }

    if (msg.includes('summary') || msg.includes('overview')) {
      const notes = JSON.parse(localStorage.getItem('notes') || '[]')
      const todos = JSON.parse(localStorage.getItem('todos') || '[]')
      const reminders = JSON.parse(localStorage.getItem('reminders') || '[]')
      const files = JSON.parse(localStorage.getItem('files') || '[]')
      const activeTodos = todos.filter((t: any) => !t.completed)
      const activeReminders = reminders.filter((r: any) => !r.completed)

      return `Here's your overview:\n📝 ${notes.length} notes\n✅ ${activeTodos.length} active tasks\n🔔 ${activeReminders.length} reminders\n📁 ${files.length} files\n\nYou're doing great! Keep up the productivity!`
    }

    if (msg.includes('help') || msg.includes('what can you do')) {
      return "I can help you:\n• View summaries of your notes, tasks, and reminders\n• Get insights about your productivity\n• Organize your files and content\n• Answer questions about your data\n\nJust ask me anything!"
    }

    if (msg.includes('thank') || msg.includes('thanks')) {
      return "You're welcome! Happy to help you stay organized! 😊"
    }

    return "I'm here to help you manage your second brain! Ask me about your notes, tasks, reminders, files, or request a summary of your data."
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date().toISOString(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(input),
        sender: 'ai',
        timestamp: new Date().toISOString(),
      }
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setIsOpen(false)} />
      )}

      {isOpen ? (
        <div className="fixed bottom-0 right-0 w-full sm:w-96 h-[600px] bg-white rounded-t-3xl sm:rounded-3xl sm:bottom-6 sm:right-6 sm:h-[600px] shadow-2xl z-50 flex flex-col">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 rounded-t-3xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-semibold text-white">AI Assistant</h3>
                <p className="text-xs text-indigo-100">Always here to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/20 rounded-lg transition"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-2xl">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition z-50"
        >
          <MessageCircle className="w-7 h-7" />
        </button>
      )}
    </>
  )
}
