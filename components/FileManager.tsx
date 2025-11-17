'use client'

import { useState, useEffect } from 'react'
import { Plus, X, Trash2, File, Download, Search, FileText, Image, Music, Video } from 'lucide-react'

interface FileItem {
  id: string
  name: string
  type: string
  size: number
  content: string
  createdAt: string
}

export default function FileManager() {
  const [files, setFiles] = useState<FileItem[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', content: '', type: 'text' })

  useEffect(() => {
    const saved = localStorage.getItem('files')
    if (saved) setFiles(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('files', JSON.stringify(files))
  }, [files])

  const handleAdd = () => {
    if (!formData.name.trim()) return

    const newFile: FileItem = {
      id: Date.now().toString(),
      ...formData,
      size: new Blob([formData.content]).size,
      createdAt: new Date().toISOString(),
    }
    setFiles([newFile, ...files])
    setIsModalOpen(false)
    setFormData({ name: '', content: '', type: 'text' })
  }

  const handleDelete = (id: string) => {
    setFiles(files.filter(f => f.id !== id))
  }

  const handleDownload = (file: FileItem) => {
    const blob = new Blob([file.content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = file.name
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image': return Image
      case 'audio': return Music
      case 'video': return Video
      default: return FileText
    }
  }

  const filteredFiles = files.filter(f =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">File Manager</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="mt-4 text-sm text-gray-500">
          {files.length} files • {formatFileSize(files.reduce((acc, f) => acc + f.size, 0))} total
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-3">
        {filteredFiles.map(file => {
          const IconComponent = getFileIcon(file.type)
          return (
            <div
              key={file.id}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-200"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-50 rounded-lg flex-shrink-0">
                  <IconComponent className="w-6 h-6 text-indigo-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 truncate">{file.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {formatFileSize(file.size)} • {new Date(file.createdAt).toLocaleDateString()}
                  </p>
                  {file.content && (
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">{file.content}</p>
                  )}
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleDownload(file)}
                    className="p-1.5 hover:bg-indigo-50 rounded-lg transition"
                  >
                    <Download className="w-4 h-4 text-indigo-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(file.id)}
                    className="p-1.5 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          )
        })}

        {filteredFiles.length === 0 && (
          <div className="text-center py-12">
            <File className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-400">No files found</p>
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
          <div className="bg-white rounded-t-3xl w-full max-h-[85vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">New File</h2>
                <button
                  onClick={() => {
                    setIsModalOpen(false)
                    setFormData({ name: '', content: '', type: 'text' })
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="File name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">File Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="text">Text Document</option>
                    <option value="image">Image</option>
                    <option value="audio">Audio</option>
                    <option value="video">Video</option>
                  </select>
                </div>

                <textarea
                  placeholder="File content or description"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[200px]"
                />

                <button
                  onClick={handleAdd}
                  className="w-full py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition"
                >
                  Add File
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
