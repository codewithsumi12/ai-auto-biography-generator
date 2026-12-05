// Output panel. Shows the generated biography with its word
// count, and actions to copy the text or save it as a draft.
function BiographyOutput({
  biography,
  wordCount,
  isGenerating,
  copied,
  onCopy,
  onSaveDraft,
}) {
  const paragraphs = biography ? biography.split('\n\n') : []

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
          <article aria-label="Biography text" className="biography-text">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </article>

          <p className="word-count">Word count: {wordCount}</p>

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
