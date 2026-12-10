import { useEffect, useState } from 'react'
import { deleteItem, fetchItems, updateItem } from '../api/itemsApi'
import ItemCard from './ItemCard'
import ItemForm from './ItemForm'
import SearchFilterBar from './SearchFilterBar'

function ItemList() {
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [type, setType] = useState('')
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [actionFeedback, setActionFeedback] = useState(null)
  const [busyItemId, setBusyItemId] = useState(null)

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(search.trim())
    }, 300)

    return () => window.clearTimeout(timeoutId)
  }, [search])

  useEffect(() => {
    const controller = new AbortController()

    async function loadItems() {
      setLoading(true)
      setError('')

      try {
        const results = await fetchItems(
          {
            search: debouncedSearch || undefined,
            type: type || undefined,
            status: status || undefined,
          },
          controller.signal,
        )
        setItems(results)
      } catch (requestError) {
        if (controller.signal.aborted) return
        setError(
          requestError.response?.data?.message ||
            'We could not load the item list. Check your connection and try again.',
        )
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadItems()
    return () => controller.abort()
  }, [debouncedSearch, type, status, refreshKey])

  function showActionError(requestError, fallback) {
    const responseData = requestError.response?.data
    const details = Array.isArray(responseData?.errors) ? responseData.errors.join(' ') : ''
    return [responseData?.message, details].filter(Boolean).join(' ') || fallback
  }

  async function handleMarkReturned(item) {
    setBusyItemId(item._id)
    setActionFeedback(null)

    try {
      await updateItem(item._id, { status: 'returned' })
      setActionFeedback({ type: 'success', message: `${item.title} marked as returned.` })
      setRefreshKey((current) => current + 1)
    } catch (requestError) {
      setActionFeedback({
        type: 'error',
        message: showActionError(requestError, 'Could not update this item. Please try again.'),
      })
    } finally {
      setBusyItemId(null)
    }
  }

  async function handleDelete(item) {
    setBusyItemId(item._id)
    setActionFeedback(null)

    try {
      await deleteItem(item._id)
      setActionFeedback({ type: 'success', message: `${item.title} was deleted.` })
      setRefreshKey((current) => current + 1)
    } catch (requestError) {
      setActionFeedback({
        type: 'error',
        message: showActionError(requestError, 'Could not delete this item. Please try again.'),
      })
    } finally {
      setBusyItemId(null)
    }
  }

  function handleCreated() {
    setActionFeedback({ type: 'success', message: 'Your item was posted successfully.' })
    setRefreshKey((current) => current + 1)
  }

  function clearFilters() {
    setSearch('')
    setDebouncedSearch('')
    setType('')
    setStatus('')
  }

  const hasFilters = Boolean(search || type || status)

  return (
    <section className="item-board" aria-labelledby="board-title">
      <ItemForm onCreated={handleCreated} />

      {actionFeedback && (
        <p
          className={`action-feedback action-feedback--${actionFeedback.type}`}
          role={actionFeedback.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
        >
          {actionFeedback.message}
        </p>
      )}

      <div className="board-heading">
        <div>
          <h2 id="board-title">Current listings</h2>
          <p>Every report is a chance to reunite someone with what matters.</p>
        </div>
        {!loading && !error && (
          <span className="result-count" aria-live="polite">
            {items.length} {items.length === 1 ? 'listing' : 'listings'}
          </span>
        )}
      </div>

      <SearchFilterBar
        search={search}
        type={type}
        status={status}
        onSearchChange={setSearch}
        onTypeChange={setType}
        onStatusChange={setStatus}
        onClear={clearFilters}
      />

      {loading ? (
        <div className="list-message" role="status" aria-live="polite">
          <span className="loading-indicator" aria-hidden="true" />
          <h3>Checking the notice board</h3>
          <p>Loading the latest campus listings.</p>
        </div>
      ) : error ? (
        <div className="list-message list-message--error" role="alert">
          <span className="message-mark" aria-hidden="true">!</span>
          <h3>Could not load listings</h3>
          <p>{error}</p>
        </div>
      ) : items.length === 0 ? (
        <div className="list-message" role="status">
          <span className="message-mark" aria-hidden="true">?</span>
          <h3>{hasFilters ? 'No matching items' : 'No listings just yet'}</h3>
          <p>
            {hasFilters
              ? 'Try another keyword or clear a filter to see more listings.'
              : 'There are no lost or found items posted right now. Check back soon.'}
          </p>
        </div>
      ) : (
        <div className="item-list" aria-live="polite">
          {items.map((item, index) => (
            <ItemCard
              key={item._id}
              item={item}
              index={index}
              busy={busyItemId === item._id}
              onMarkReturned={handleMarkReturned}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ItemList