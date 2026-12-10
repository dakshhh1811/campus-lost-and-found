import { useState } from 'react'

function ItemCard({ item, index, busy, onMarkReturned, onDelete }) {
  const type = item.type === 'found' ? 'found' : 'lost'
  const status = item.status === 'returned' ? 'returned' : 'open'
  const [confirmingDelete, setConfirmingDelete] = useState(false)

  function confirmDelete() {
    onDelete(item)
    setConfirmingDelete(false)
  }

  return (
    <article className="item-card" style={{ animationDelay: `${Math.min(index, 8) * 35}ms` }}>
      <div className="item-card-main">
        <div className="item-labels">
          <span className={`type-tag type-tag--${type}`}>{type}</span>
          <span className={`status-tag status-tag--${status}`}>{status}</span>
        </div>
        <h3>{item.title}</h3>
        <p className="item-description">{item.description || 'No description provided.'}</p>
      </div>

      <div className="item-detail">
        <span className="item-detail-label">Last seen at</span>
        <span className="item-detail-value">{item.location}</span>
      </div>

      <div className="item-detail item-contact">
        <span className="item-detail-label">Contact</span>
        <span className="item-detail-value">{item.contact}</span>
      </div>

      <div className="item-card-actions">
        {status === 'open' && (
          <button
            className="item-action-button item-action-button--return"
            type="button"
            disabled={busy}
            onClick={() => onMarkReturned(item)}
          >
            {busy ? 'Updating…' : 'Mark as returned'}
          </button>
        )}
        {confirmingDelete ? (
          <div className="delete-confirmation" role="group" aria-label={`Confirm deleting ${item.title}`}>
            <span>Delete this item?</span>
            <button
              className="item-action-button item-action-button--delete-confirm"
              type="button"
              disabled={busy}
              onClick={confirmDelete}
            >
              Confirm
            </button>
            <button
              className="item-action-button item-action-button--cancel"
              type="button"
              disabled={busy}
              onClick={() => setConfirmingDelete(false)}
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            className="item-action-button item-action-button--delete"
            type="button"
            disabled={busy}
            onClick={() => setConfirmingDelete(true)}
          >
            Delete
          </button>
        )}
      </div>
    </article>
  )
}

export default ItemCard