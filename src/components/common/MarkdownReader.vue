<script setup>
import { computed } from 'vue'

const props = defineProps({
  markdown: {
    type: String,
    required: true
  }
})

// Parser Markdown aman yang menangani escaping HTML (<Transition>, <KeepAlive>, dll.)
const formattedHtml = computed(() => {
  if (!props.markdown) return ''

  let text = props.markdown

  // 1. Ekstrak Fenced Code Blocks ```lang ... ``` terlebih dahulu agar tidak terpengaruh escape
  const codeBlocks = []
  text = text.replace(/```([a-z0-9_-]*)\n([\s\S]*?)```/gi, (match, lang, code) => {
    const placeholder = `__CODE_BLOCK_${codeBlocks.length}__`
    const escapedCode = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
    codeBlocks.push(`<div class="doc-code-block"><div class="code-lang">${lang || 'code'}</div><pre><code>${escapedCode}</code></pre></div>`)
    return placeholder
  })

  // 2. Ekstrak Inline Code `...` agar konten di dalam inline code ter-escape dengan benar (misal `<Transition>`)
  const inlineCodes = []
  text = text.replace(/`([^`]+)`/g, (match, code) => {
    const placeholder = `__INLINE_CODE_${inlineCodes.length}__`
    const escapedInline = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
    inlineCodes.push(`<code class="doc-inline-code">${escapedInline}</code>`)
    return placeholder
  })

  // 3. Escape sisa raw HTML yang ada di luar blok code untuk mencegah tag rusak
  text = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // 4. Format Markdown Elements
  // Headings
  text = text.replace(/^# (.*$)/gim, '<h1 class="doc-h1">$1</h1>')
  text = text.replace(/^## (.*$)/gim, '<h2 class="doc-h2">$1</h2>')
  text = text.replace(/^### (.*$)/gim, '<h3 class="doc-h3">$1</h3>')

  // Blockquotes
  text = text.replace(/^\&gt; (.*$)/gim, '<blockquote class="doc-quote">$1</blockquote>')
  text = text.replace(/^\> (.*$)/gim, '<blockquote class="doc-quote">$1</blockquote>')

  // Lists
  text = text.replace(/^\- (.*$)/gim, '<li class="doc-li">$1</li>')
  text = text.replace(/^\* (.*$)/gim, '<li class="doc-li">$1</li>')
  text = text.replace(/^([0-9]+\.) (.*$)/gim, '<li class="doc-li-num"><span>$1</span> $2</li>')

  // Bold & Italic
  text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
  text = text.replace(/\*(.*?)\*/g, '<em>$1</em>')

  // 5. Kembalikan placeholder Inline Code & Code Block
  inlineCodes.forEach((codeHtml, idx) => {
    text = text.replace(`__INLINE_CODE_${idx}__`, codeHtml)
  })

  codeBlocks.forEach((blockHtml, idx) => {
    text = text.replace(`__CODE_BLOCK_${idx}__`, blockHtml)
  })

  // 6. Format Paragraphs
  const lines = text.split('\n\n')
  return lines.map(line => {
    line = line.trim()
    if (!line) return ''
    if (line.startsWith('<h1') || line.startsWith('<h2') || line.startsWith('<h3') || 
        line.startsWith('<div class="doc-code') || line.startsWith('<blockquote') ||
        line.startsWith('<li')) {
      return line
    }
    return `<p class="doc-p">${line.replace(/\n/g, '<br/>')}</p>`
  }).join('')
})
</script>

<template>
  <div class="markdown-reader" v-html="formattedHtml"></div>
</template>

<style>
.markdown-reader {
  line-height: 1.7;
  color: var(--text-main);
}
.doc-h1 {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text-main);
  margin: 0 0 1.25rem 0;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border-color);
}
.doc-h2 {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-main);
  margin: 1.75rem 0 0.75rem 0;
}
.doc-h3 {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--text-main);
  margin: 1.25rem 0 0.5rem 0;
}
.doc-p {
  margin: 0 0 1rem 0;
  color: var(--text-main);
  font-size: 0.92rem;
}
.doc-quote {
  margin: 1rem 0;
  padding: 0.75rem 1rem;
  background: var(--bg-subtle);
  border-left: 4px solid var(--accent-color);
  border-radius: 4px;
  color: var(--text-muted);
  font-style: italic;
}
.doc-li, .doc-li-num {
  font-size: 0.9rem;
  margin-bottom: 0.4rem;
  color: var(--text-main);
  margin-left: 1.5rem;
}
.doc-inline-code {
  background: var(--bg-subtle);
  color: var(--accent-text);
  padding: 0.15rem 0.45rem;
  border-radius: 5px;
  font-family: 'JetBrains Mono', Consolas, Monaco, monospace;
  font-size: 0.88em;
  font-weight: 600;
  border: 1px solid var(--border-color);
}
.doc-code-block {
  margin: 1.25rem 0;
  background: var(--code-bg);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  overflow: hidden;
}
.code-lang {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-muted);
  font-size: 0.7rem;
  text-transform: uppercase;
  font-weight: 700;
  padding: 0.3rem 0.8rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}
.doc-code-block pre {
  margin: 0;
  padding: 1rem;
  overflow-x: auto;
}
.doc-code-block code {
  color: var(--code-text);
  font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace;
  font-size: 0.85rem;
  line-height: 1.6;
}
</style>
