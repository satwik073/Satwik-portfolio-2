'use client'

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement
    const dark = !root.classList.contains('dark')
    root.classList.toggle('dark', dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {}
  }

  return (
    <button
      type='button'
      onClick={toggle}
      aria-label='Toggle dark mode'
      className='grid h-9 w-9 place-items-center rounded-full border border-line transition-colors hover:bg-ink hover:text-paper'>
      <svg width='16' height='16' viewBox='0 0 24 24' fill='none' aria-hidden>
        <circle cx='12' cy='12' r='9' stroke='currentColor' strokeWidth='1.6' />
        <path d='M12 3a9 9 0 0 1 0 18z' fill='currentColor' />
      </svg>
    </button>
  )
}
