import { useState } from 'react'
import ResidentForm from './components/ResidentForm.jsx'
import BiographyOutput from './components/BiographyOutput.jsx'
import DraftsList from './components/DraftsList.jsx'
import { generateBiography, countWords } from './lib/generateBiography.js'
import { sanitizeFormData } from './lib/sanitize.js'

const DRAFTS_KEY = 'biography-drafts'

const emptyForm = {
  fullName: '',
  age: '',
  gender: 'Female',
  hometown: '',
  occupation: '',
  hobbies: '',
  skills: '',
  highlights: '',
  goals: '',
  tone: 'Friendly',
}

// Simulated analytics ping required by the project brief. Fired
// whenever a primary action (generate, copy, save, delete) completes.
function logInteraction() {
  console.log(
    '[Analytics] User interacted with Code Freeze: AI Auto-Biography Generator'
  )
}

function loadDrafts() {
  try {
    const saved = localStorage.getItem(DRAFTS_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

function App() {
  const [formData, setFormData] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [biography, setBiography] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)
  const [drafts, setDrafts] = useState(loadDrafts)
  const [searchTerm, setSearchTerm] = useState('')
  const [lastGenerated, setLastGenerated] = useState(null)

  function handleChange(field, value) {
    setFormData((previous) => ({ ...previous, [field]: value }))
    setErrors((previous) => {
      if (!previous[field]) {
        return previous
      }
      const next = { ...previous }
      delete next[field]
      return next
    })
  }

  function validate(clean) {
    const nextErrors = {}
    if (clean.fullName === '') {
      nextErrors.fullName = 'Please enter the full name.'
    }
    const ageNumber = Number(clean.age)
    if (
      clean.age === '' ||
      Number.isNaN(ageNumber) ||
      ageNumber < 1 ||
      ageNumber > 120
    ) {
      nextErrors.age = 'Please enter a valid age between 1 and 120.'
    }
    return nextErrors
  }

  function handleGenerate() {
    // Sanitize first so no markup is ever kept in state.
    const clean = sanitizeFormData(formData)
    const validationErrors = validate(clean)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    setCopied(false)
    setIsGenerating(true)
    setBiography('')

    const dataForGenerator = { ...clean, age: Number(clean.age) }

    // A short delay simulates a network request so the loading
    // indicator is visible, as required for slow connections.
    setTimeout(() => {
      const text = generateBiography(dataForGenerator)
      setBiography(text)
      setLastGenerated({ formData: dataForGenerator, biography: text })
      setIsGenerating(false)
      logInteraction()
    }, 900)
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(biography)
      setCopied(true)
      logInteraction()
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  function persistDrafts(nextDrafts) {
    setDrafts(nextDrafts)
    try {
      localStorage.setItem(DRAFTS_KEY, JSON.stringify(nextDrafts))
    } catch {
      // Storage can be unavailable (private mode); the list still
      // works for the current session in that case.
    }
  }

  function handleSaveDraft() {
    if (!lastGenerated) {
      return
    }
    const draft = {
      id: Date.now().toString(),
      name: lastGenerated.formData.fullName,
      createdAt: new Date().toISOString(),
      formData: lastGenerated.formData,
      biography: lastGenerated.biography,
    }
    persistDrafts([draft, ...drafts])
    logInteraction()
  }

  function handleViewDraft(draft) {
    setBiography(draft.biography)
    setLastGenerated({ formData: draft.formData, biography: draft.biography })
    setCopied(false)
  }

  function handleDeleteDraft(id) {
    persistDrafts(drafts.filter((draft) => draft.id !== id))
    logInteraction()
  }

  const visibleDrafts = drafts.filter((draft) =>
    draft.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  )

  return (
    <div className="page">
      <header className="site-header">
        <h1>Shelter Portal</h1>
        <p className="site-subtitle">AI Auto-Biography Generator</p>
      </header>

      <main className="site-main">
        <div className="layout">
          <ResidentForm
            formData={formData}
            errors={errors}
            onChange={handleChange}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />
          <BiographyOutput
            biography={biography}
            wordCount={countWords(biography)}
            isGenerating={isGenerating}
            copied={copied}
            onCopy={handleCopy}
            onSaveDraft={handleSaveDraft}
            resident={lastGenerated ? lastGenerated.formData : null}
          />
        </div>

        <DraftsList
          drafts={visibleDrafts}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onView={handleViewDraft}
          onDelete={handleDeleteDraft}
        />
      </main>

      <footer className="site-footer">
        <p>Shelter Portal - Resident Biography Management</p>
      </footer>
    </div>
  )
}

export default App
