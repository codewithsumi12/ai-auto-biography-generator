// Saved drafts list. Drafts are stored in the browser and can be
// searched by resident name. Shows the brief's empty state
// message whenever there is nothing to display.
function DraftsList({ drafts, searchTerm, onSearchChange, onView, onDelete }) {
  function getPreview(text) {
    if (text.length <= 140) {
      return text
    }
    return text.slice(0, 140) + '...'
  }

  function formatDate(value) {
    return new Date(value).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <section aria-labelledby="drafts-heading" className="panel">
      <h2 id="drafts-heading">Saved Drafts</h2>

      <div className="field">
        <label htmlFor="draftSearch">Search drafts by name</label>
        <input
          id="draftSearch"
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Search drafts by name"
          className="input"
          autoComplete="off"
        />
      </div>

      {drafts.length === 0 && (
        <p className="empty-state" role="status">
          No data found
        </p>
      )}

      {drafts.length > 0 && (
        <ul className="draft-list">
          {drafts.map((draft) => (
            <li key={draft.id} className="draft-item">
              <div className="draft-info">
                <p className="draft-name">{draft.name}</p>
                <p className="draft-date">{formatDate(draft.createdAt)}</p>
                <p className="draft-preview">{getPreview(draft.biography)}</p>
              </div>
              <div className="button-row">
                <button
                  type="button"
                  className="button"
                  onClick={() => onView(draft)}
                  aria-label={'View biography of ' + draft.name}
                >
                  View
                </button>
                <button
                  type="button"
                  className="button"
                  onClick={() => onDelete(draft.id)}
                  aria-label={'Delete biography draft of ' + draft.name}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default DraftsList
