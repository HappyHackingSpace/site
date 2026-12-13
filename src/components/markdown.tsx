import ReactMarkdown, { defaultUrlTransform } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import rehypeSanitize from 'rehype-sanitize'
import type { ReactNode } from 'react'
import rehypeTidy from '@/lib/rehype-tidy'
import rehypeDemote from '@/lib/rehype-demote'
import { anchorIds, githubIds } from '@/lib/headings'

// Event bodies and READMEs mix Markdown with raw HTML, so it is parsed and
// then sanitized. `repo` resolves a README's relative links and images.
const text = (n: ReactNode): string => (typeof n === 'string' || typeof n === 'number' ? String(n) : Array.isArray(n) ? n.map(text).join('') : n && typeof n === 'object' && 'props' in n ? text((n.props as { children?: ReactNode }).children) : '')

// `anchors` gives h2 and h3 the same ids the post's table of contents links to.
// A README gets GitHub's ids on every heading, so its own contents links work.
export function Markdown({ children, repo, anchors }: { children: string; repo?: string; anchors?: boolean }) {
  const id = anchorIds()
  const gh = githubIds()
  const heading = (Tag: 'h2' | 'h3' | 'h4' | 'h5' | 'h6', ids: (t: string) => string) => function Heading({ children: c }: { children?: ReactNode }) {
    return <Tag id={ids(text(c))}>{c}</Tag>
  }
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
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw, rehypeTidy, rehypeSanitize, rehypeDemote]} urlTransform={resolve}
        components={{
          // READMEs can hold hundreds of badges. Lazy images load when scrolled to, and
          // React does not preload them when the page is only prefetched from a link.
          // eslint-disable-next-line @next/next/no-img-element
          img: ({ src, alt, title, width, height }) => <img src={src} alt={alt ?? ''} title={title} width={width} height={height} loading="lazy" decoding="async" />,
          // Code blocks scroll sideways; focusable so keyboard users can scroll them too.
          pre: ({ children: c }) => <pre tabIndex={0}>{c}</pre>,
          ...(repo && { h2: heading('h2', gh), h3: heading('h3', gh), h4: heading('h4', gh), h5: heading('h5', gh), h6: heading('h6', gh) }),
          ...(anchors && { h2: heading('h2', id), h3: heading('h3', id) })
        }}>
        {children}
      </ReactMarkdown>
    </div>
  )
}
