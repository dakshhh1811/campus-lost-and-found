function ItemCard({ item, index }) {
  const type = item.type === 'found' ? 'found' : 'lost'
  const status = item.status === 'returned' ? 'returned' : 'open'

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
    </article>
  )
}

export default ItemCard