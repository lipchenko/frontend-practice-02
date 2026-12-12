import React, { useState, useEffect } from 'react'

export default function ItemForm({ onAdd, editingItem, onUpdate, onCancelEdit }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Обучение')
  const [priority, setPriority] = useState('средний')

  useEffect(() => {
    if (editingItem) {
      setTitle(editingItem.title)
      setCategory(editingItem.category)
      setPriority(editingItem.priority)
    } else {
      setTitle('')
      setCategory('Обучение')
      setPriority('средний')
    }
  }, [editingItem])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) {
      alert('Название не может быть пустым!')
      return
    }

    if (editingItem) {
      onUpdate({ ...editingItem, title: title.trim(), category, priority })
    } else {
      onAdd({ title: title.trim(), category, priority, status: false })
    }

    setTitle('')
    setCategory('Обучение')
    setPriority('средний')
  }

  return (
    <form onSubmit={handleSubmit} className="item-form">
      <h2>{editingItem ? 'Редактировать запись' : 'Добавить запись'}</h2>

      <div className="form-group">
        <label htmlFor="title">Название:</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Введите название"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">Категория:</label>
        <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Обучение">Обучение</option>
          <option value="Покупки">Покупки</option>
          <option value="Здоровье">Здоровье</option>
          <option value="Развлечения">Развлечения</option>
          <option value="Работа">Работа</option>
          <option value="Другое">Другое</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="priority">Приоритет:</label>
        <select id="priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="низкий">Низкий</option>
          <option value="средний">Средний</option>
          <option value="высокий">Высокий</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {editingItem ? 'Сохранить' : 'Добавить'}
        </button>
        {editingItem && (
          <button type="button" onClick={onCancelEdit} className="btn-secondary">
            Отмена
          </button>
        )}
      </div>
    </form>
  )
}