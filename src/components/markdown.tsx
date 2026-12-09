import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import rehypeSanitize from 'rehype-sanitize'

// Event bodies mix Markdown with HTML pasted from older platforms, so raw HTML
// is parsed and then sanitized.
export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-hhs">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw, rehypeSanitize]}>
        {children}
      </ReactMarkdown>
    </div>
  )
}
