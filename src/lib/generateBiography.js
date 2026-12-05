// Rule-based biography generator.
//
// Builds a short three-paragraph biography from the resident's
// details. The paragraphs follow the shape of a person's story:
// where they come from and the life they have lived, the work
// and interests that filled their days, and finally the moments
// they are proud of and the hopes they hold for the future.
// Sentence patterns are hand-written for each tone, with a few
// variations picked at random so repeated use does not feel
// mechanical. Every resident is presented with warmth and
// dignity, never pity. Optional fields are skipped gracefully,
// so the text reads naturally even when only basic details
// are known.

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

// Paragraph one: who the resident is, where they come from,
// and the spirit with which they have lived their life.
function buildIntroduction(data, firstName, p) {
  if (data.tone === 'Formal') {
    const origin = data.hometown
      ? ', and originally hails from ' + data.hometown
      : ''
    const first =
      data.fullName +
      ', aged ' +
      data.age +
      ', is a resident of the shelter' +
      origin +
      '.'
    const second =
      p.Possessive +
      ' life has been marked by steady work, perseverance and a deep' +
      ' sense of responsibility towards ' +
      p.possessive +
      ' family and community.'
    const third =
      p.Subject +
      ' ' +
      p.is +
      ' known among the staff and fellow residents for ' +
      p.possessive +
      ' composed nature and cooperative spirit.'
    return first + ' ' + second + ' ' + third
  }

  if (data.tone === 'Inspiring') {
    const began = data.hometown ? ' that began in ' + data.hometown : ''
    const first =
      'Some lives quietly teach us what strength looks like, and the' +
      ' life of ' +
      data.fullName +
      ' is one of them.'
    const second =
      'At ' +
      data.age +
      ', ' +
      firstName +
      ' carries the wisdom of a long journey' +
      began +
      ' — a journey shaped by hard work, by loss, and by an unbroken' +
      ' will to carry on.'
    const third =
      'Today, as a member of our shelter family, ' +
      firstName +
      ' continues to show everyone around ' +
      p.object +
      ' that dignity and hope do not fade with circumstance.'
    return first + ' ' + second + ' ' + third
  }

  // Friendly (default)
  const opener = data.hometown
    ? pick([
        data.fullName +
          ' is a ' +
          data.age +
          '-year-old from ' +
          data.hometown +
          ', and today ' +
          p.subject +
          ' ' +
          p.is +
          ' a much-loved member of our shelter family.',
        'Originally from ' +
          data.hometown +
          ', ' +
          data.fullName +
          ' is a ' +
          data.age +
          '-year-old who now calls our shelter ' +
          p.possessive +
          ' home.',
      ])
    : data.fullName +
      ' is a ' +
      data.age +
      '-year-old who now calls our shelter ' +
      p.possessive +
      ' home, and ' +
      p.subject +
      ' ' +
      p.is +
      ' a much-loved part of our everyday life here.'
  const journey = pick([
    p.Possessive +
      ' life has taken ' +
      p.object +
      ' through seasons of hard work and change, and ' +
      p.subject +
      ' ' +
      p.has +
      ' met each one with quiet courage.',
    'The road that brought ' +
      firstName +
      ' to us was not always an easy one, yet ' +
      p.subject +
      ' ' +
      p.has +
      ' travelled it with patience and grace.',
  ])
  const today = pick([
    'Those who know ' +
      p.object +
      ' speak of ' +
      p.possessive +
      ' gentle manner, and of a ready smile that brightens the home.',
    'Staff and fellow residents alike value ' +
      p.possessive +
      ' kindness, ' +
      p.possessive +
      ' warmth and the quiet calm that surrounds ' +
      p.object +
      '.',
  ])
  return opener + ' ' + journey + ' ' + today
}

// Paragraph two: the working life, the interests that filled
// the free hours, and the skills gathered along the way.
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
          ', where ' +
          p.subject +
          ' earned the respect of colleagues through sincere and' +
          ' dependable service.'
      )
    } else if (data.tone === 'Inspiring') {
      sentences.push(
        'For years, ' +
          firstName +
          ' gave ' +
          p.possessive +
          ' strength and skill to work as ' +
          article +
          ' ' +
          data.occupation +
          ', building a life of dignity through honest labour.'
      )
    } else {
      sentences.push(
        pick([
          'For many years, ' +
            firstName +
            ' worked as ' +
            article +
            ' ' +
            data.occupation +
            ', a role ' +
            p.subject +
            ' carried out with pride and dedication.',
          'Much of ' +
            p.possessive +
            ' working life was spent as ' +
            article +
            ' ' +
            data.occupation +
            ', and those days are still a source of well-earned pride.',
        ])
      )
    }
  }

  if (hobbies.length > 0) {
    const hobbiesText = listToText(hobbies)
    if (data.tone === 'Formal') {
      sentences.push(
        p.Possessive +
          ' interests include ' +
          hobbiesText +
          ', which continue to provide relaxation and engagement.'
      )
    } else if (data.tone === 'Inspiring') {
      sentences.push(
        'Through every hardship, ' +
          p.possessive +
          ' love of ' +
          hobbiesText +
          ' has remained a source of comfort and quiet joy.'
      )
    } else {
      sentences.push(
        pick([
          p.Possessive +
            ' heart has always belonged to ' +
            hobbiesText +
            ', and these pastimes still bring ' +
            p.object +
            ' peace and pleasure.',
          p.Subject +
            ' ' +
            p.has +
            ' always made time for ' +
            hobbiesText +
            ', and these simple pleasures continue to brighten ' +
            p.possessive +
            ' days.',
        ])
      )
    }
  }

  if (skills.length > 0) {
    const skillsText = listToText(skills)
    // When a sentence has already covered work or interests, the
    // skills sentence opens with a connecting phrase instead of
    // repeating the same pattern.
    const followsAnother = sentences.length > 0
    if (data.tone === 'Formal') {
      sentences.push(
        p.Possessive +
          ' skills include ' +
          skillsText +
          ', which remain of practical value to the shelter community.'
      )
    } else if (data.tone === 'Inspiring') {
      sentences.push(
        'Gifted in ' +
          skillsText +
          ', ' +
          firstName +
          ' shares those talents freely, lifting the spirits of' +
          ' everyone around ' +
          p.object +
          '.'
      )
    } else if (followsAnother) {
      sentences.push(
        pick([
          'Alongside this, ' +
            p.subject +
            ' ' +
            p.is +
            ' skilled in ' +
            skillsText +
            ', and is always ready to lend a hand to a fellow resident.',
          p.Possessive +
            ' skills include ' +
            skillsText +
            ', and fellow residents often benefit from ' +
            p.possessive +
            ' generous help.',
        ])
      )
    } else {
      sentences.push(
        p.Possessive +
          ' skills include ' +
          skillsText +
          ', and ' +
          p.subject +
          ' ' +
          p.is +
          ' always ready to lend a hand to a fellow resident.'
      )
    }
  }

  if (sentences.length === 0) {
    if (data.tone === 'Formal') {
      sentences.push(
        p.Subject +
          ' ' +
          p.is +
          ' an active part of the daily life of the home, joining its' +
          ' activities and helping fellow residents whenever ' +
          p.subject +
          ' can.'
      )
    } else if (data.tone === 'Inspiring') {
      sentences.push(
        'These days, ' +
          p.possessive +
          ' time is spent in the company of fellow residents — joining' +
          ' the activities of the home and offering a helping hand' +
          ' wherever one is needed.'
      )
    } else {
      sentences.push(
        firstName +
          ' spends ' +
          p.possessive +
          ' days taking part in the daily life of the home — joining' +
          ' in its activities, sharing meals and conversation, and' +
          ' helping fellow residents whenever ' +
          p.subject +
          ' can.'
      )
    }
  }

  return sentences.join(' ')
}

// Paragraph three: the moments the resident is proud of, the
// hopes held for the future, and a closing word from the shelter.
function buildHighlightsAndGoals(data, firstName, p) {
  const sentences = []

  if (data.highlights) {
    if (data.tone === 'Formal') {
      sentences.push(
        p.Possessive +
          ' life includes several experiences and achievements of note.'
      )
    } else if (data.tone === 'Inspiring') {
      sentences.push(
        p.Possessive +
          ' journey holds moments that speak of what determination' +
          ' and faith can achieve.'
      )
    } else {
      sentences.push(
        pick([
          'Looking back, there is much in ' +
            p.possessive +
            ' life that fills ' +
            p.object +
            ' with pride.',
          'There are chapters of ' +
            p.possessive +
            ' life that are remembered with particular pride.',
        ])
      )
    }
    sentences.push(asSentence(data.highlights))
  }

  if (data.goals) {
    if (data.tone === 'Formal') {
      sentences.push(
        'With regard to the future, ' +
          p.subject +
          ' ' +
          p.has +
          ' expressed the following hopes.'
      )
    } else if (data.tone === 'Inspiring') {
      sentences.push(
        'And the story is not finished yet. ' +
          firstName +
          ' still holds hopes for the road ahead, and speaks of them' +
          ' with quiet determination.'
      )
    } else {
      sentences.push(
        pick([
          'When the future comes up in conversation, ' +
            p.possessive +
            ' wishes prove simple and heartfelt.',
          'As for the days ahead, ' +
            p.possessive +
            ' hopes are simple ones, held close to ' +
            p.possessive +
            ' heart.',
        ])
      )
    }
    sentences.push(asSentence(data.goals))
  }

  if (sentences.length === 0) {
    if (data.tone === 'Formal') {
      sentences.push(
        firstName +
          ' is presently beginning a new phase of life at the shelter,' +
          ' and the staff will support ' +
          p.object +
          ' in settling in.'
      )
    } else if (data.tone === 'Inspiring') {
      sentences.push(
        'Now, a new chapter of ' +
          p.possessive +
          ' story is being written here, among people who care for ' +
          p.object +
          '.'
      )
    } else {
      sentences.push(
        firstName +
          ' is now settling into a new chapter of life at the shelter,' +
          ' surrounded by care, company and good conversation.'
      )
    }
  }

  if (data.tone === 'Formal') {
    sentences.push(
      'The shelter is pleased to have ' +
        firstName +
        ' in its care, and we wish ' +
        p.object +
        ' continued good health and contentment in the years ahead.'
    )
  } else if (data.tone === 'Inspiring') {
    sentences.push(
      'We are honoured to walk beside ' +
        p.object +
        ' in this chapter of ' +
        p.possessive +
        ' life, for a story of such courage deserves a hopeful' +
        ' road ahead.'
    )
  } else {
    sentences.push(
      'We are truly glad to have ' +
        firstName +
        ' with us, and we look forward to sharing the next chapter' +
        ' of ' +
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
