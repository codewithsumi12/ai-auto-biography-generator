// Rule-based biography generator.
//
// Builds a short three-paragraph biography from the resident's
// details using sentence templates. A few opening and closing
// lines are picked at random so repeated use does not feel
// mechanical. Optional fields are skipped gracefully, so the
// text reads naturally even when only basic details are known.

function getPronouns(gender) {
  if (gender === 'Female') {
    return {
      subject: 'she',
      Subject: 'She',
      object: 'her',
      possessive: 'her',
      Possessive: 'Her',
      is: 'is',
      has: 'has',
    }
  }
  if (gender === 'Male') {
    return {
      subject: 'he',
      Subject: 'He',
      object: 'him',
      possessive: 'his',
      Possessive: 'His',
      is: 'is',
      has: 'has',
    }
  }
  return {
    subject: 'they',
    Subject: 'They',
    object: 'them',
    possessive: 'their',
    Possessive: 'Their',
    is: 'are',
    has: 'have',
  }
}

function pick(options) {
  return options[Math.floor(Math.random() * options.length)]
}

// "a" or "an" depending on the first letter of the word.
function articleFor(word) {
  const first = word.trim().charAt(0).toLowerCase()
  return 'aeiou'.includes(first) ? 'an' : 'a'
}

// Splits a comma separated input into a clean list of items.
function splitList(text) {
  if (!text) {
    return []
  }
  return text
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item !== '')
}

// Turns ["cooking", "tailoring"] into "cooking and tailoring".
function listToText(items) {
  if (items.length === 1) {
    return items[0]
  }
  if (items.length === 2) {
    return items[0] + ' and ' + items[1]
  }
  return items.slice(0, -1).join(', ') + ' and ' + items[items.length - 1]
}

// Makes sure a free-text value ends like a proper sentence.
function asSentence(text) {
  const trimmed = text.trim()
  if (trimmed === '') {
    return ''
  }
  const lastChar = trimmed.charAt(trimmed.length - 1)
  if (lastChar === '.' || lastChar === '!' || lastChar === '?') {
    return trimmed
  }
  return trimmed + '.'
}

function buildIntroduction(data, firstName, p) {
  const fromHome = data.hometown ? ' from ' + data.hometown : ''

  if (data.tone === 'Formal') {
    const fromFormal = data.hometown
      ? ' who originally hails from ' + data.hometown
      : ''
    return (
      data.fullName +
      ', aged ' +
      data.age +
      ', is a resident of the shelter' +
      fromFormal +
      '. ' +
      p.Possessive +
      ' life has been marked by hard work, perseverance and a deep sense of responsibility towards ' +
      p.possessive +
      ' family and community. ' +
      p.Subject +
      ' is known among the staff and fellow residents for ' +
      p.possessive +
      ' calm nature and cooperative spirit.'
    )
  }

  if (data.tone === 'Inspiring') {
    const began = data.hometown ? ' that began in ' + data.hometown : ''
    return (
      'Every life tells a story, and the story of ' +
      data.fullName +
      ' is one of strength and hope. At ' +
      data.age +
      ', ' +
      firstName +
      ' carries the experience of a lifetime' +
      began +
      '. ' +
      p.Possessive +
      ' journey reminds us that difficult times do not define a person; the courage to rise again does. Today, as a member of our shelter family, ' +
      firstName +
      ' continues to inspire everyone who meets ' +
      p.object +
      '.'
    )
  }

  // Friendly (default)
  const opener = pick([
    'This is the story of ' +
      data.fullName +
      ', a cheerful ' +
      data.age +
      '-year-old' +
      fromHome +
      '.',
    'Meet ' +
      data.fullName +
      ', a warm-hearted ' +
      data.age +
      '-year-old' +
      fromHome +
      '.',
  ])
  const journey = pick([
    firstName +
      "'s journey has seen many ups and downs, but " +
      p.subject +
      ' ' +
      p.has +
      ' faced every phase of life with courage and a smile.',
    'Life has not always been easy for ' +
      firstName +
      ', yet ' +
      p.subject +
      ' ' +
      p.has +
      ' always found the strength to keep moving forward.',
  ])
  const today =
    'Today, ' +
    p.subject +
    ' ' +
    p.is +
    ' a valued member of our shelter family, and ' +
    p.possessive +
    ' presence brings warmth to everyone around ' +
    p.object +
    '.'
  return opener + ' ' + journey + ' ' + today
}

function buildBackground(data, firstName, p) {
  const sentences = []
  const hobbies = splitList(data.hobbies)
  const skills = splitList(data.skills)

  if (data.occupation) {
    const article = articleFor(data.occupation)
    if (data.tone === 'Formal') {
      sentences.push(
        firstName +
          ' was employed as ' +
          article +
          ' ' +
          data.occupation +
          ' and earned the respect of colleagues through years of sincere work.'
      )
    } else if (data.tone === 'Inspiring') {
      sentences.push(
        firstName +
          ' spent years working as ' +
          article +
          ' ' +
          data.occupation +
          ', giving ' +
          p.possessive +
          ' best to the work and to the people around ' +
          p.object +
          '.'
      )
    } else {
      sentences.push(
        'Before coming to the shelter, ' +
          firstName +
          ' worked as ' +
          article +
          ' ' +
          data.occupation +
          ', a role ' +
          p.subject +
          ' carried out with great dedication.'
      )
    }
  }

  if (hobbies.length > 0) {
    const hobbiesText = listToText(hobbies)
    if (data.tone === 'Formal') {
      sentences.push(
        p.Subject +
          ' has a keen interest in ' +
          hobbiesText +
          ', which continue to be a source of relaxation and engagement.'
      )
    } else if (data.tone === 'Inspiring') {
      sentences.push(
        'Even today, ' +
          p.possessive +
          ' love for ' +
          hobbiesText +
          ' keeps ' +
          p.possessive +
          ' spirit young and ' +
          p.possessive +
          ' days full of meaning.'
      )
    } else {
      sentences.push(
        'In ' +
          p.possessive +
          ' free time, ' +
          p.subject +
          ' enjoys ' +
          hobbiesText +
          ', and these small joys keep ' +
          p.possessive +
          ' days bright and active.'
      )
    }
  }

  if (skills.length > 0) {
    const skillsText = listToText(skills)
    if (data.tone === 'Formal') {
      sentences.push(
        p.Possessive +
          ' skills include ' +
          skillsText +
          ', which remain valuable to the shelter community.'
      )
    } else if (data.tone === 'Inspiring') {
      sentences.push(
        p.Possessive +
          ' skills include ' +
          skillsText +
          ', and ' +
          p.subject +
          ' shares them generously, turning everyday moments into small acts of kindness.'
      )
    } else {
      sentences.push(
        p.Possessive +
          ' skills include ' +
          skillsText +
          ', and ' +
          p.subject +
          ' is always happy to lend a hand to fellow residents.'
      )
    }
  }

  if (sentences.length === 0) {
    sentences.push(
      firstName +
        ' spends ' +
        p.possessive +
        ' days at the shelter taking part in daily activities and helping fellow residents whenever ' +
        p.subject +
        ' can.'
    )
  }

  return sentences.join(' ')
}

function buildHighlightsAndGoals(data, firstName, p) {
  const sentences = []

  if (data.highlights) {
    if (data.tone === 'Formal') {
      sentences.push(
        p.Possessive + ' life includes several notable experiences and achievements.'
      )
    } else if (data.tone === 'Inspiring') {
      sentences.push(
        p.Possessive +
          ' life is a collection of moments that show what determination can achieve.'
      )
    } else {
      sentences.push(
        'There is much in ' +
          p.possessive +
          ' life that ' +
          p.subject +
          ' looks back on with pride.'
      )
    }
    sentences.push(asSentence(data.highlights))
  }

  if (data.goals) {
    if (data.tone === 'Formal') {
      sentences.push(
        'Looking ahead, ' + p.subject + ' has clear hopes for the time to come.'
      )
    } else if (data.tone === 'Inspiring') {
      sentences.push(
        'The road ahead still holds dreams for ' +
          firstName +
          ', and ' +
          p.subject +
          ' pursues them with hope.'
      )
    } else {
      sentences.push(
        'When ' +
          p.subject +
          ' thinks about the future, ' +
          p.possessive +
          ' wishes are simple and heartfelt.'
      )
    }
    sentences.push(asSentence(data.goals))
  }

  if (sentences.length === 0) {
    sentences.push(
      firstName + ' is now beginning a new chapter of life at the shelter.'
    )
  }

  if (data.tone === 'Formal') {
    sentences.push(
      'The shelter is pleased to support ' +
        firstName +
        ', and we wish ' +
        p.object +
        ' good health and happiness in the years ahead.'
    )
  } else if (data.tone === 'Inspiring') {
    sentences.push(
      'As ' +
        firstName +
        ' begins this new chapter, we stand beside ' +
        p.object +
        ' — because every story deserves a hopeful ending, and ' +
        p.possessive +
        ' story is far from over.'
    )
  } else {
    sentences.push(
      'We are glad to have ' +
        firstName +
        ' with us, and we look forward to being a small part of the next chapter of ' +
        p.possessive +
        ' story.'
    )
  }

  return sentences.join(' ')
}

// Main entry point. Expects sanitized form data and returns the
// biography as plain text with paragraphs separated by blank lines.
export function generateBiography(data) {
  const firstName = data.fullName.split(' ')[0]
  const p = getPronouns(data.gender)

  const paragraphs = [
    buildIntroduction(data, firstName, p),
    buildBackground(data, firstName, p),
    buildHighlightsAndGoals(data, firstName, p),
  ]

  return paragraphs.join('\n\n')
}

export function countWords(text) {
  if (!text) {
    return 0
  }
  return text.trim().split(/\s+/).filter(Boolean).length
}
