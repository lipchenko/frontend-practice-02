import React from 'react'

export default function Filters({
  searchQuery, setSearchQuery,
  categoryFilter, setCategoryFilter,
  statusFilter, setStatusFilter,
  sortBy, setSortBy,
  onReset,
  categories
}) {
  return (
    <div className="filters">
      <div className="filter-group">
        <label htmlFor="search">🔍 Поиск:</label>
        <input
          id="search"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Введите название..."
        />
      </div>

      <div className="filter-group">
        <label htmlFor="category">Категория:</label>
        <select
          id="category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="">Все категории</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="status">Статус:</label>
        <select
          id="status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">Все</option>
          <option value="active">Не выполнено</option>
          <option value="completed">Выполнено</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort">Сортировка:</label>
        <select
          id="sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="none">Без сортировки</option>
          <option value="title-asc">По названию (А-Я)</option>
          <option value="title-desc">По названию (Я-А)</option>
          <option value="priority">По приоритету</option>
        </select>
      </div>

      <button onClick={onReset} className="btn-reset">
        Сбросить фильтры
      </button>
    </div>
  )
}