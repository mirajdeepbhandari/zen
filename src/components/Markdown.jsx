import { marked } from 'marked'

marked.setOptions({ breaks: true }) // a plain newline (no blank line, no markdown) still breaks the line

// Markdown collapses any run of blank lines into one paragraph break; keep the extra ones as
// visible gaps instead, so "3 blank lines" looks different from "1 blank line".
const keepBlankLines = (text) => text.replace(/\n{2,}/g, (run) => '\n\n' + '&nbsp;\n\n'.repeat(run.length - 2))

// Renders admin-authored markdown (job descriptions). Trusted content only (one admin account),
// so no sanitizer on top of marked.
export default function Markdown({ text, className }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: marked.parse(keepBlankLines(text || '')) }} />
}
