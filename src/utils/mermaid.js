/*
 * Turns the ```mermaid placeholders emitted by markdown.js into SVG diagrams.
 * Mermaid is large, so it is only downloaded when a note actually contains a diagram.
 */
let mermaidPromise = null
let nextId = 0

function loadMermaid() {
  mermaidPromise ??= import('mermaid')
    .then(({ default: mermaid }) => {
      mermaid.initialize({ startOnLoad: false, theme: 'default', securityLevel: 'strict' })
      return mermaid
    })
    .catch((e) => {
      mermaidPromise = null // allow a retry on the next note (e.g. after being offline)
      throw e
    })
  return mermaidPromise
}

/**
 * Render every diagram inside `root`. If one fails, its source code stays visible.
 * @param {HTMLElement | null} root
 */
export async function renderMermaidIn(root) {
  const blocks = [...(root?.querySelectorAll('.mermaid-block:not([data-rendered])') ?? [])]
  if (!blocks.length) return

  let mermaid
  try {
    mermaid = await loadMermaid()
  } catch (e) {
    console.warn('[mermaid] gagal dimuat', e)
    return
  }

  for (const block of blocks) {
    if (!block.isConnected) return // user already moved on to another note
    const id = `mermaid-${nextId++}`
    try {
      const { svg } = await mermaid.render(id, block.textContent)
      block.innerHTML = svg
      block.dataset.rendered = 'true'
      // Wide diagrams shrink to fit, but not below a readable width (then they scroll)
      const el = block.querySelector('svg')
      const naturalWidth = el?.viewBox?.baseVal?.width
      if (naturalWidth) el.style.minWidth = `${Math.min(naturalWidth, 560)}px`
    } catch (e) {
      console.warn('[mermaid] diagram tidak valid', e)
      document.getElementById(`d${id}`)?.remove() // temp node mermaid leaves behind on errors
    }
  }
}
