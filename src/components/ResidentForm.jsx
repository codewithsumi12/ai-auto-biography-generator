// Resident details form. Collects the basic information staff
// enter for a shelter resident and triggers biography generation.
// Validation errors are passed in from the parent and shown under
// the fields they belong to.
function ResidentForm({ formData, errors, onChange, onGenerate, isGenerating }) {
  function handleChange(event) {
    onChange(event.target.name, event.target.value)
  }

  function handleSubmit(event) {
    event.preventDefault()
    onGenerate()
  }

  return (
    <section aria-labelledby="resident-form-heading" className="panel">
      <h2 id="resident-form-heading">Resident Details</h2>
      <p className="panel-note">
        Fill in the details below and generate a short biography for the
        resident. Fields marked with * are required.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="fullName">Full Name *</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            aria-label="Full Name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            className={errors.fullName ? 'input input-error' : 'input'}
            autoComplete="off"
          />
          {errors.fullName && (
            <p id="fullName-error" className="error-text" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="age">Age *</label>
            <input
              id="age"
              name="age"
              type="number"
              min="1"
              max="120"
              value={formData.age}
              onChange={handleChange}
              aria-label="Age"
              aria-invalid={Boolean(errors.age)}
              aria-describedby={errors.age ? 'age-error' : undefined}
              className={errors.age ? 'input input-error' : 'input'}
            />
            {errors.age && (
              <p id="age-error" className="error-text" role="alert">
                {errors.age}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              aria-label="Gender"
              className="input"
            >
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="hometown">Hometown</label>
          <input
            id="hometown"
            name="hometown"
            type="text"
            value={formData.hometown}
            onChange={handleChange}
            aria-label="Hometown"
            className="input"
            autoComplete="off"
          />
        </div>

        <div className="field">
          <label htmlFor="occupation">Previous Occupation</label>
          <input
            id="occupation"
            name="occupation"
            type="text"
            value={formData.occupation}
            onChange={handleChange}
            aria-label="Previous Occupation"
            className="input"
            autoComplete="off"
          />
        </div>

        <div className="field">
          <label htmlFor="hobbies">Hobbies (comma separated)</label>
          <input
            id="hobbies"
            name="hobbies"
            type="text"
            value={formData.hobbies}
            onChange={handleChange}
            aria-label="Hobbies"
            className="input"
            autoComplete="off"
          />
        </div>

        <div className="field">
          <label htmlFor="skills">Skills (comma separated)</label>
          <input
            id="skills"
            name="skills"
            type="text"
            value={formData.skills}
            onChange={handleChange}
            aria-label="Skills"
            className="input"
            autoComplete="off"
          />
        </div>

        <div className="field">
          <label htmlFor="highlights">Life Highlights</label>
          <textarea
            id="highlights"
            name="highlights"
            rows="3"
            value={formData.highlights}
            onChange={handleChange}
            aria-label="Life Highlights"
            className="input"
          />
        </div>

        <div className="field">
          <label htmlFor="goals">Future Goals</label>
          <textarea
            id="goals"
            name="goals"
            rows="3"
            value={formData.goals}
            onChange={handleChange}
            aria-label="Future Goals"
            className="input"
          />
        </div>

        <div className="field">
          <label htmlFor="tone">Tone</label>
          <select
            id="tone"
            name="tone"
            value={formData.tone}
            onChange={handleChange}
            aria-label="Tone"
            className="input"
          >
            <option value="Friendly">Friendly</option>
            <option value="Formal">Formal</option>
            <option value="Inspiring">Inspiring</option>
          </select>
        </div>

        <button
          type="submit"
          className="button button-primary"
          disabled={isGenerating}
          aria-label="Generate Biography"
        >
          {isGenerating ? (
            <>
              <span className="spinner" aria-hidden="true"></span>
              Generating...
            </>
          ) : (
            'Generate Biography'
          )}
        </button>
      </form>
    </section>
  )
}

export default ResidentForm
