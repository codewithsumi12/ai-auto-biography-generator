// Removes HTML tags and script-like content from user input.
// Every text value from the form passes through here before it is
// stored in state or localStorage, so markup can never be saved
// or rendered back into the page.
export function sanitizeText(value) {
  if (value === null || value === undefined) {
    return ''
  }

  let text = String(value)

  // Drop whole script/style blocks including their contents
  text = text.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
  text = text.replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, '')

  // Remove any remaining HTML tags
  text = text.replace(/<[^>]*>/g, '')

  // Remove javascript: URLs that may appear as plain text
  text = text.replace(/javascript\s*:/gi, '')

  return text.trim()
}

// Sanitizes every string field of the resident form in one pass.
export function sanitizeFormData(formData) {
  const clean = {}
  for (const key of Object.keys(formData)) {
    const value = formData[key]
    clean[key] = typeof value === 'string' ? sanitizeText(value) : value
  }
  return clean
}
