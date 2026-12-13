import { createHighlighter, type BundledLanguage, type Highlighter } from 'shiki'

/**
 * Editor-style code block. Highlighting runs at build time in a server
 * component (Shiki, VS Code grammars), so the page ships zero extra JS.
 */
const THEME = 'github-dark-default'
const LANGS = ['tsx', 'ts', 'javascript', 'python', 'bash', 'sql', 'css', 'json', 'yaml', 'markdown', 'http', 'dockerfile', 'prisma', 'jsx'] as const

const ALIAS: Record<string, string> = { typescript: 'ts', js: 'javascript', sh: 'bash', shell: 'bash', yml: 'yaml', md: 'markdown' }
const LABEL: Record<string, string> = {
  tsx: 'TSX',
  ts: 'TypeScript',
  javascript: 'JavaScript',
  jsx: 'JSX',
  python: 'Python',
  bash: 'Terminal',
  sql: 'SQL',
  css: 'CSS',
  json: 'JSON',
  yaml: 'YAML',
  markdown: 'Markdown',
  http: 'HTTP',
  dockerfile: 'Dockerfile',
  prisma: 'Prisma',
  text: 'Text',
}
const FILE: Record<string, string> = {
  tsx: 'page.tsx',
  ts: 'index.ts',
  javascript: 'index.js',
  jsx: 'App.jsx',
  python: 'main.py',
  bash: 'zsh',
  sql: 'query.sql',
  css: 'styles.css',
  json: 'data.json',
  yaml: 'config.yml',
  markdown: 'README.md',
  http: 'request.http',
  dockerfile: 'Dockerfile',
  prisma: 'schema.prisma',
  text: 'output.txt',
}

let highlighter: Promise<Highlighter> | undefined
const getHighlighter = () => (highlighter ??= createHighlighter({ themes: [THEME], langs: [...LANGS] }))

export default async function CodeBlock({ code, lang }: { code: string; lang: string }) {
  const id = ALIAS[lang] ?? lang
  const known = (LANGS as readonly string[]).includes(id)
  const source = code.replace(/\n+$/, '')
  const lines = known
    ? (await getHighlighter()).codeToTokens(source, { lang: id as BundledLanguage, theme: THEME }).tokens
    : source.split('\n').map((l) => [{ content: l, color: '#c9d1d9' }])
  const isShell = id === 'bash'

  return (
    <figure className='code-editor mt-7 overflow-hidden rounded-[16px] border border-[#30363d] bg-[#0d1117] shadow-[0_24px_48px_-28px_rgb(1_4_9/0.6)]'>
      {/* window bar */}
      <figcaption className='flex items-center gap-3 border-b border-[#21262d] bg-[#161b22] pl-4 pr-3'>
        <span aria-hidden className='flex gap-1.5'>
          <span className='h-3 w-3 rounded-full bg-[#ff5f57]' />
          <span className='h-3 w-3 rounded-full bg-[#febc2e]' />
          <span className='h-3 w-3 rounded-full bg-[#28c840]' />
        </span>
        <span className='-mb-px ml-2 flex items-center gap-2 border-x border-t border-[#30363d] border-b-[#0d1117] bg-[#0d1117] px-3.5 py-2 font-mono text-[12px] text-[#e6edf3]'>
          <span aria-hidden className='h-2 w-2 rounded-full bg-[#2f81f7]' />
          {FILE[id] ?? 'snippet'}
        </span>
        <span className='ml-auto font-mono text-[11px] uppercase tracking-[0.1em] text-[#8b949e]'>{LABEL[id] ?? lang}</span>
      </figcaption>

      <pre className='overflow-x-auto py-4 font-mono text-[13px] leading-[1.7]' data-lang={id}>
        <code className='grid min-w-max'>
          {lines.map((line, i) => (
            <span key={i} className='code-line flex pr-6'>
              <span aria-hidden className='w-12 shrink-0 select-none pr-4 text-right text-[#7d8590]'>
                {isShell ? (source.split('\n')[i].trim() && !source.split('\n')[i].trim().startsWith('#') ? '$' : '') : i + 1}
              </span>
              <span>
                {line.length === 0 || (line.length === 1 && line[0].content === '')
                  ? ' '
                  : line.map((t, j) => (
                      <span key={j} style={{ color: t.color }}>
                        {t.content}
                      </span>
                    ))}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}
