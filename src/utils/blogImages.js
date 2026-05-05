const assetModules = import.meta.glob('../assets/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  import: 'default',
})

const assetEntries = Object.entries(assetModules).map(([path, url]) => {
  const fileName = path.split('/').pop() || ''
  const normalized = normalize(fileName)
  const tokens = normalized.split(' ').filter(Boolean)
  return { path, fileName, url, normalized, tokens }
})

function normalize(value) {
  return String(value)
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function buildKeywords(post) {
  const text = normalize(`${post.title || ''} ${post.excerpt || ''} ${post.category || ''}`)
  return Array.from(
    new Set(
      text
        .split(' ')
        .filter((word) => word.length > 2)
        .filter((word) => !['the', 'and', 'for', 'with', 'from', 'this', 'that', 'your'].includes(word)),
    ),
  )
}

function scoreAsset(tokens, keywords) {
  let score = 0
  for (const keyword of keywords) {
    if (tokens.includes(keyword)) score += 5
    else if (tokens.some((token) => token.includes(keyword) || keyword.includes(token))) score += 2
  }
  return score
}

export function getImageForBlogPost(post) {
  const keywords = buildKeywords(post)
  if (!assetEntries.length) return null

  let best = null
  for (const entry of assetEntries) {
    const score = scoreAsset(entry.tokens, keywords)
    if (!best || score > best.score) best = { ...entry, score }
  }

  if (!best || best.score <= 0) return assetEntries[0].url
  return best.url
}

export function getImageByKeywords(keywords = []) {
  if (!assetEntries.length) return null
  const normalizedKeywords = keywords.map((item) => normalize(item)).filter(Boolean)

  let best = null
  for (const entry of assetEntries) {
    const score = scoreAsset(entry.tokens, normalizedKeywords)
    if (!best || score > best.score) best = { ...entry, score }
  }

  if (!best || best.score <= 0) return assetEntries[0].url
  return best.url
}

