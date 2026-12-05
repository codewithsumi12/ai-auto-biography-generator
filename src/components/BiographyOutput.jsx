// Output panel. Shows the generated biography presented as a
// document sheet - the resident's name as the sheet heading, a
// small detail line under it, then the text - with its word
// count, and actions to copy the text or save it as a draft.
function BiographyOutput({
  biography,
  wordCount,
  isGenerating,
  copied,
  onCopy,
  onSaveDraft,
  resident,
}) {
  const paragraphs = biography ? biography.split('\n\n') : []

  const detailParts = []
  if (resident) {
    if (resident.age !== '' && resident.age !== undefined) {
      detailParts.push('Age ' + resident.age)
    }
    if (resident.hometown) {
      detailParts.push(resident.hometown)
    }
  }

  return (
    <section aria-labelledby="biography-output-heading" className="panel">
      <h2 id="biography-output-heading">Generated Biography</h2>

      {isGenerating && (
        <p className="status-text" role="status">
          <span className="spinner spinner-dark" aria-hidden="true"></span>
          Generating biography, please wait...
        </p>
      )}

      {!isGenerating && !biography && (
        <p className="panel-note">
          The generated biography will appear here. Enter the resident
          details and click Generate Biography.
        </p>
      )}

      {!isGenerating && biography && (
        <>
          <div className="sheet">
            {resident && resident.fullName && (
              <h3 className="sheet-title">{resident.fullName}</h3>
            )}
            {detailParts.length > 0 && (
              <p className="sheet-meta">{detailParts.join(' · ')}</p>
            )}

            <article aria-label="Biography text" className="biography-text">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </article>

            <p className="word-count">Word count: {wordCount}</p>
          </div>

          <div className="button-row">
            <button
              type="button"
              className="button"
              onClick={onCopy}
              aria-label="Copy biography to clipboard"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              className="button"
              onClick={onSaveDraft}
              aria-label="Save biography as draft"
            >
              Save as Draft
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default BiographyOutput
