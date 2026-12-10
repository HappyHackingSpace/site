import ReactMarkdown, { defaultUrlTransform } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import rehypeSanitize from 'rehype-sanitize'
import rehypeTidy from '@/lib/rehype-tidy'

// Event bodies and READMEs mix Markdown with raw HTML, so it is parsed and
// then sanitized. `repo` resolves a README's relative links and images.
export function Markdown({ children, repo }: { children: string; repo?: string }) {
  const resolve = (url: string, key: string) => {
    const safe = defaultUrlTransform(url)
    if (!repo || /^([a-z]+:|#|\/\/)/i.test(safe)) return safe
    const path = safe.replace(/^\.?\//, '')
    return key === 'src'
      ? `https://raw.githubusercontent.com/HappyHackingSpace/${repo}/HEAD/${path}`
      : `https://github.com/HappyHackingSpace/${repo}/blob/HEAD/${path}`
  }
  return (
    <div className="prose-hhs">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw, rehypeTidy, rehypeSanitize]} urlTransform={resolve}>
        {children}
      </ReactMarkdown>
    </div>
  )
}
