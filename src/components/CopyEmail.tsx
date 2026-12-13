'use client'

import { useState } from 'react'
import { PROFILE } from '@/content/profile'

/** Copies the email address; falls back to opening the mail app. */
export default function CopyEmail({ className = 'pill' }: { className?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type='button'
      className={className}
      aria-live='polite'
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(PROFILE.email)
          setCopied(true)
          setTimeout(() => setCopied(false), 1800)
        } catch {
          location.href = `mailto:${PROFILE.email}`
        }
      }}>
      {copied ? 'Copied ✓' : 'Copy email'}
    </button>
  )
}
