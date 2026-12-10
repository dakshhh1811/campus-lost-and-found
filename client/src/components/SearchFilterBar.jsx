function SearchFilterBar({
  search,
  type,
  status,
  onSearchChange,
  onTypeChange,
  onStatusChange,
  onClear,
}) {
  const hasFilters = search || type || status

  return (
    <form className="filter-bar" role="search" onSubmit={(event) => event.preventDefault()}>
      <label className="filter-field search-filter-field">
        <span>Search items</span>
        <span className="search-control">
          <span className="search-glyph" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Try “blue backpack” or “library”"
            autoComplete="off"
          />
        </span>
      </label>

      <label className="filter-field">
        <span>Listing type</span>
        <select value={type} onChange={(event) => onTypeChange(event.target.value)}>
          <option value="">All types</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>
      </label>

      <label className="filter-field">
        <span>Status</span>
        <select value={status} onChange={(event) => onStatusChange(event.target.value)}>
          <option value="">All statuses</option>
          <option value="open">Open</option>
          <option value="returned">Returned</option>
        </select>
      </label>

      {hasFilters && (
        <button className="clear-filters" type="button" onClick={onClear}>
          Clear filters
        </button>
      )}
    </form>
  )
}

export default SearchFilterBar