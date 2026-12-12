import React, { useState, useEffect } from 'react'
import ItemForm from './components/ItemForm'
import ItemCard from './components/ItemCard'
import Filters from './components/Filters'
import Stats from './components/Stats'

const STORAGE_KEY = 'tracker-items'

const initialItems = [
  { id: 1, title: 'Прочитать книгу "Чистый код"', category: 'Обучение', priority: 'высокий', status: false },
  { id: 2, title: 'Купить продукты', category: 'Покупки', priority: 'средний', status: false },
  { id: 3, title: 'Позвонить врачу', category: 'Здоровье', priority: 'высокий', status: true },
  { id: 4, title: 'Посмотреть фильм "Начало"', category: 'Развлечения', priority: 'низкий', status: true },
  { id: 5, title: 'Сделать домашнее задание', category: 'Обучение', priority: 'высокий', status: false },
  { id: 6, title: 'Записаться в спортзал', category: 'Здоровье', priority: 'средний', status: false },
  { id: 7, title: 'Оплатить интернет', category: 'Покупки', priority: 'средний', status: true },
  { id: 8, title: 'Встретиться с друзьями', category: 'Развлечения', priority: 'низкий', status: false }
]

function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialItems
  })

  const [activeTab, setActiveTab] = useState('list')
  const [editingItem, setEditingItem] = useState(null)

  // Фильтры
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [sortBy, setSortBy] = useState('none')

  // Сохранение в localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  // Уникальные категории
  const categories = [...new Set(items.map(i => i.category))]

  // CRUD
  const addItem = (newItem) => {
    setItems([...items, { ...newItem, id: Date.now() }])
  }

  const updateItem = (updated) => {
    setItems(items.map(i => i.id === updated.id ? updated : i))
    setEditingItem(null)
  }

  const deleteItem = (id) => {
    setItems(items.filter(i => i.id !== id))
  }

  const toggleItem = (id) => {
    setItems(items.map(i => i.id === id ? { ...i, status: !i.status } : i))
  }

  const resetFilters = () => {
    setSearchQuery('')
    setCategoryFilter('')
    setStatusFilter('')
    setSortBy('none')
  }

  // Фильтрация и сортировка
  const filteredItems = items
    .filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = !categoryFilter || item.category === categoryFilter
      const matchesStatus =
        !statusFilter ||
        (statusFilter === 'completed' && item.status) ||
        (statusFilter === 'active' && !item.status)
      return matchesSearch && matchesCategory && matchesStatus
    })
    .sort((a, b) => {
      if (sortBy === 'title-asc') return a.title.localeCompare(b.title)
      if (sortBy === 'title-desc') return b.title.localeCompare(a.title)
      if (sortBy === 'priority') {
        const order = { 'высокий': 3, 'средний': 2, 'низкий': 1 }
        return order[b.priority] - order[a.priority]
      }
      return 0
    })

  return (
    <div className="app">
      <header className="app-header">
        <h1>📋 Трекер задач</h1>
        <nav className="tabs">
          <button
            className={activeTab === 'list' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('list')}
          >
            Список
          </button>
          <button
            className={activeTab === 'stats' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('stats')}
          >
            Статистика
          </button>
        </nav>
      </header>

      <main className="app-main">
        {activeTab === 'list' ? (
          <>
            <ItemForm
              onAdd={addItem}
              editingItem={editingItem}
              onUpdate={updateItem}
              onCancelEdit={() => setEditingItem(null)}
            />

            <Filters
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              sortBy={sortBy}
              setSortBy={setSortBy}
              onReset={resetFilters}
              categories={categories}
            />

            {filteredItems.length === 0 ? (
              <div className="empty-message">
                <p>🔍 Записи не найдены. Попробуйте изменить фильтры.</p>
              </div>
            ) : (
              <div className="item-list">
                {filteredItems.map(item => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    onToggle={toggleItem}
                    onDelete={deleteItem}
                    onEdit={setEditingItem}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <Stats items={items} />
        )}
      </main>
    </div>
  )
}

export default App