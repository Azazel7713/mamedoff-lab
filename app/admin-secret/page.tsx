'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Lock, Unlock, Plus, Edit, Trash2, Save, X, Image as ImageIcon } from 'lucide-react'

interface PortfolioItem {
  id: number
  title: string
  category: string
  description: string
  image: string
  technologies: string[]
  link: string
  github: string
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([])
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null)
  const [isAddingNew, setIsAddingNew] = useState(false)
  const [newItem, setNewItem] = useState<Omit<PortfolioItem, 'id'>>({
    title: '',
    category: '',
    description: '',
    image: '',
    technologies: [],
    link: '',
    github: ''
  })

  // Mock authentication - in real app this would be proper JWT auth
  const handleLogin = () => {
    if (username === 'admin' && password === 'mycite2024') {
      setIsAuthenticated(true)
      localStorage.setItem('adminAuth', 'true')
    } else {
      alert('Yanlış istifadəçi adı və ya şifrə!')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('adminAuth')
  }

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth')
    if (auth === 'true') {
      setIsAuthenticated(true)
    }
    
    // Load mock data
    setPortfolioItems([
      {
        id: 1,
        title: 'E-commerce Platform',
        category: 'Veb sayt',
        description: 'Müasir e-commerce platforması React və Node.js ilə hazırlanıb',
        image: '/api/placeholder/400/300',
        technologies: ['React', 'Node.js', 'MongoDB'],
        link: '#',
        github: '#'
      },
      // ... other items
    ])
  }, [])

  const handleAddItem = () => {
    if (newItem.title && newItem.category && newItem.description) {
      const item: PortfolioItem = {
        ...newItem,
        id: Date.now()
      }
      setPortfolioItems([...portfolioItems, item])
      setNewItem({
        title: '',
        category: '',
        description: '',
        image: '',
        technologies: [],
        link: '',
        github: ''
      })
      setIsAddingNew(false)
    }
  }

  const handleEditItem = (item: PortfolioItem) => {
    setEditingItem(item)
  }

  const handleSaveEdit = () => {
    if (editingItem) {
      setPortfolioItems(portfolioItems.map(item => 
        item.id === editingItem.id ? editingItem : item
      ))
      setEditingItem(null)
    }
  }

  const handleDeleteItem = (id: number) => {
    if (confirm('Bu elementi silmək istədiyinizə əminsiniz?')) {
      setPortfolioItems(portfolioItems.filter(item => item.id !== id))
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-accent p-8 rounded-2xl border border-secondary/20 max-w-md w-full"
        >
          <div className="text-center mb-8">
            <Lock className="w-16 h-16 text-secondary mx-auto mb-4" />
            <h1 className="text-2xl font-display font-bold text-secondary">
              Admin Panel
            </h1>
            <p className="text-light-gray mt-2">
              Giriş etmək üçün məlumatlarınızı daxil edin
            </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }} className="space-y-4">
            <div>
              <label className="block text-secondary font-medium mb-2">
                İstifadəçi adı
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary focus:outline-none focus:border-secondary/40"
                placeholder="İstifadəçi adı"
                required
              />
            </div>

            <div>
              <label className="block text-secondary font-medium mb-2">
                Şifrə
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary focus:outline-none focus:border-secondary/40"
                placeholder="Şifrə"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-secondary text-primary font-medium py-3 px-6 rounded-lg hover:bg-light-gray transition-colors"
            >
              Giriş et
            </button>
          </form>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-primary p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-secondary">
              Admin Panel
            </h1>
            <p className="text-light-gray">Portfolio idarəetməsi</p>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={() => setIsAddingNew(true)}
              className="flex items-center gap-2 px-6 py-3 bg-secondary text-primary font-medium rounded-lg hover:bg-light-gray transition-colors"
            >
              <Plus size={20} />
              Yeni iş əlavə et
            </button>
            
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-6 py-3 border border-secondary text-secondary font-medium rounded-lg hover:bg-secondary hover:text-primary transition-colors"
            >
              <Unlock size={20} />
              Çıxış
            </button>
          </div>
        </div>

        {/* Portfolio Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item) => (
            <div key={item.id} className="bg-accent p-6 rounded-2xl border border-secondary/20">
              <div className="mb-4">
                <div className="h-32 bg-gradient-to-br from-secondary/10 to-light-gray/10 rounded-lg mb-3" />
                <h3 className="text-xl font-display font-bold text-secondary mb-2">
                  {item.title}
                </h3>
                <p className="text-light-gray text-sm mb-2">{item.category}</p>
                <p className="text-light-gray text-sm line-clamp-2">{item.description}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEditItem(item)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-secondary text-primary font-medium rounded-lg hover:bg-light-gray transition-colors"
                >
                  <Edit size={16} />
                  Düzənlə
                </button>
                <button
                  onClick={() => handleDeleteItem(item.id)}
                  className="px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Item Modal */}
        {isAddingNew && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-accent p-8 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-display font-bold text-secondary">
                  Yeni iş əlavə et
                </h2>
                <button
                  onClick={() => setIsAddingNew(false)}
                  className="text-light-gray hover:text-secondary"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-secondary font-medium mb-2">Başlıq</label>
                  <input
                    type="text"
                    value={newItem.title}
                    onChange={(e) => setNewItem({...newItem, title: e.target.value})}
                    className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary"
                    placeholder="Layihə başlığı"
                  />
                </div>

                <div>
                  <label className="block text-secondary font-medium mb-2">Kateqoriya</label>
                  <select
                    value={newItem.category}
                    onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                    className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary"
                  >
                    <option value="">Kateqoriya seçin</option>
                    <option value="Veb sayt">Veb sayt</option>
                    <option value="Telegram Bot">Telegram Bot</option>
                    <option value="Mini-app">Mini-app</option>
                    <option value="Oyun">Oyun</option>
                  </select>
                </div>

                <div>
                  <label className="block text-secondary font-medium mb-2">Təsvir</label>
                  <textarea
                    value={newItem.description}
                    onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary"
                    placeholder="Layihə təsviri"
                  />
                </div>

                <div>
                  <label className="block text-secondary font-medium mb-2">Şəkil URL</label>
                  <input
                    type="text"
                    value={newItem.image}
                    onChange={(e) => setNewItem({...newItem, image: e.target.value})}
                    className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary"
                    placeholder="Şəkil linki"
                  />
                </div>

                <div>
                  <label className="block text-secondary font-medium mb-2">Texnologiyalar (vergüllə ayırın)</label>
                  <input
                    type="text"
                    value={newItem.technologies.join(', ')}
                    onChange={(e) => setNewItem({...newItem, technologies: e.target.value.split(',').map(t => t.trim())})}
                    className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary"
                    placeholder="React, Node.js, MongoDB"
                  />
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-secondary font-medium mb-2">Layihə linki</label>
                    <input
                      type="text"
                      value={newItem.link}
                      onChange={(e) => setNewItem({...newItem, link: e.target.value})}
                      className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary"
                      placeholder="https://..."
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-secondary font-medium mb-2">GitHub linki</label>
                    <input
                      type="text"
                      value={newItem.github}
                      onChange={(e) => setNewItem({...newItem, github: e.target.value})}
                      className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary"
                      placeholder="https://github.com/..."
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={handleAddItem}
                  className="flex-1 bg-secondary text-primary font-medium py-3 px-6 rounded-lg hover:bg-light-gray transition-colors"
                >
                  Əlavə et
                </button>
                <button
                  onClick={() => setIsAddingNew(false)}
                  className="flex-1 border border-secondary text-secondary font-medium py-3 px-6 rounded-lg hover:bg-secondary hover:text-primary transition-colors"
                >
                  Ləğv et
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Edit Item Modal */}
        {editingItem && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-accent p-8 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-display font-bold text-secondary">
                  İşi düzənlə
                </h2>
                <button
                  onClick={() => setEditingItem(null)}
                  className="text-light-gray hover:text-secondary"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-secondary font-medium mb-2">Başlıq</label>
                  <input
                    type="text"
                    value={editingItem.title}
                    onChange={(e) => setEditingItem({...editingItem, title: e.target.value})}
                    className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary"
                  />
                </div>

                <div>
                  <label className="block text-secondary font-medium mb-2">Kateqoriya</label>
                  <select
                    value={editingItem.category}
                    onChange={(e) => setEditingItem({...editingItem, category: e.target.value})}
                    className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary"
                  >
                    <option value="Veb sayt">Veb sayt</option>
                    <option value="Telegram Bot">Telegram Bot</option>
                    <option value="Mini-app">Mini-app</option>
                    <option value="Oyun">Oyun</option>
                  </select>
                </div>

                <div>
                  <label className="block text-secondary font-medium mb-2">Təsvir</label>
                  <textarea
                    value={editingItem.description}
                    onChange={(e) => setEditingItem({...editingItem, description: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary"
                  />
                </div>

                <div>
                  <label className="block text-secondary font-medium mb-2">Şəkil URL</label>
                  <input
                    type="text"
                    value={editingItem.image}
                    onChange={(e) => setEditingItem({...editingItem, image: e.target.value})}
                    className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary"
                  />
                </div>

                <div>
                  <label className="block text-secondary font-medium mb-2">Texnologiyalar (vergüllə ayırın)</label>
                  <input
                    type="text"
                    value={editingItem.technologies.join(', ')}
                    onChange={(e) => setEditingItem({...editingItem, technologies: e.target.value.split(',').map(t => t.trim())})}
                    className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary"
                  />
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-secondary font-medium mb-2">Layihə linki</label>
                    <input
                      type="text"
                      value={editingItem.link}
                      onChange={(e) => setEditingItem({...editingItem, link: e.target.value})}
                      className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-secondary font-medium mb-2">GitHub linki</label>
                    <input
                      type="text"
                      value={editingItem.github}
                      onChange={(e) => setEditingItem({...editingItem, github: e.target.value})}
                      className="w-full px-4 py-3 bg-primary border border-secondary/20 rounded-lg text-secondary"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 bg-secondary text-primary font-medium py-3 px-6 rounded-lg hover:bg-light-gray transition-colors"
                >
                  <Save size={20} className="inline mr-2" />
                  Saxla
                </button>
                <button
                  onClick={() => setEditingItem(null)}
                  className="flex-1 border border-secondary text-secondary font-medium py-3 px-6 rounded-lg hover:bg-secondary hover:text-primary transition-colors"
                >
                  Ləğv et
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}
