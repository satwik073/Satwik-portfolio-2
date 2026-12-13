'use client'

import { useState } from 'react'
import { PROFILE } from '@/content/profile'

/** This form is for hiring only — no general enquiries. */
export const REASONS = ['Full-time role', 'Contract role', 'Referral / intro'] as const
export const SENDERS = ['Recruiter / talent partner', 'Hiring manager', 'Engineering leader', 'Founder'] as const

type Status = 'idle' | 'sending' | 'sent' | 'error'

const field =
  'mt-2 w-full rounded-none border-0 border-b border-line bg-transparent px-0 py-3 text-[18px] outline-none transition-colors placeholder:text-ink-2/60 focus:border-ink'

export default function ContactForm({ submitLabel = 'Send message' }: { submitLabel?: string }) {
  const [reason, setReason] = useState<(typeof REASONS)[number]>(REASONS[0])
  const [sender, setSender] = useState<(typeof SENDERS)[number]>(SENDERS[0])
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      // Same delivery as before: FormSubmit forwards the message to the inbox.
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          reason,
          sender,
          _subject: `Hiring: ${reason} — ${data.name}${data.company ? ` (${data.company})` : ''} · ${sender}`,
          _template: 'table',
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div role='status' className='rounded-[18px] bg-accent p-10 text-accent-ink'>
        <p className='h-sub'>
          Thanks — message received.
        </p>
        <p className='mt-4 opacity-70'>I usually reply within a day.</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className='space-y-10'>
      {[
        { legend: 'I’m hiring for', options: REASONS, value: reason, set: setReason as (v: string) => void },
        { legend: 'I’m a', options: SENDERS, value: sender, set: setSender as (v: string) => void },
      ].map((g) => (
        <fieldset key={g.legend}>
          <legend className='label'>{g.legend}</legend>
          <div className='mt-4 flex flex-wrap gap-2'>
            {g.options.map((r) => (
              <button
                key={r}
                type='button'
                aria-pressed={g.value === r}
                onClick={() => g.set(r)}
                className={`rounded-full border px-4 py-2 text-[14px] transition-colors ${
                  g.value === r ? 'border-ink bg-ink text-paper' : 'border-line hover:border-ink'
                }`}>
                {r}
              </button>
            ))}
          </div>
        </fieldset>
      ))}

      <div className='grid gap-10 sm:grid-cols-2'>
        <label className='block'>
          <span className='label'>Your name</span>
          <input name='name' required autoComplete='name' className={field} placeholder='Jane Doe' />
        </label>
        <label className='block'>
          <span className='label'>Work email</span>
          <input name='email' type='email' required autoComplete='email' className={field} placeholder='jane@company.com' />
        </label>
      </div>

      <div className='grid gap-10 sm:grid-cols-2'>
        <label className='block'>
          <span className='label'>Company</span>
          <input name='company' required autoComplete='organization' className={field} placeholder='Acme Inc.' />
        </label>
        <label className='block'>
          <span className='label'>Role or job link (optional)</span>
          <input name='role' className={field} placeholder='SDE 2, Frontend · job link' />
        </label>
      </div>

      <label className='block'>
        <span className='label'>Message</span>
        <textarea
          name='message'
          required
          rows={5}
          className={`${field} resize-y`}
          placeholder='The role, team, location or remote, and next step…'
        />
      </label>

      <input type='text' name='_honey' tabIndex={-1} autoComplete='off' className='hidden' aria-hidden />

      <div className='flex flex-wrap items-center gap-6'>
        <button type='submit' disabled={status === 'sending'} className='pill pill-solid group disabled:opacity-60'>
          {status === 'sending' ? 'Sending…' : submitLabel} <span className='arrow'>↗</span>
        </button>
        {status === 'error' && (
          <p role='alert' className='text-[14px] text-accent'>
            Couldn’t send — please email {PROFILE.email} directly.
          </p>
        )}
      </div>
    </form>
  )
}
