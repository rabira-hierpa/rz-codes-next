'use client'

import React, { useRef, useState, useSyncExternalStore, type ChangeEvent, type FormEvent } from 'react'

import {
  ArrowUpRightIcon,
  CalendarIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from '@/components/landing/icons'
import { CONTACT, contact } from '@/content/site'

type FormData = {
  name: string
  email: string
  subject: string
  message: string
}

type Status = {
  submitting: boolean
  submitted: boolean
  error: boolean
  message: string
}

const emptyForm: FormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const contactOptions = [
  {
    href: CONTACT.calendly,
    label: contact.callLabel,
    detail: contact.callHint,
    Icon: CalendarIcon,
    rel: 'noopener noreferrer',
  },
  {
    href: `mailto:${CONTACT.email}`,
    label: 'Email',
    detail: CONTACT.email,
    Icon: MailIcon,
    copy: CONTACT.email,
  },
  {
    // rel="me": these profiles belong to the site owner (identity verification).
    href: CONTACT.linkedin,
    label: 'LinkedIn',
    detail: 'in/rabira',
    Icon: LinkedInIcon,
    rel: 'me noopener noreferrer',
  },
  {
    href: CONTACT.github,
    label: 'GitHub',
    detail: 'rabira-hierpa',
    Icon: GitHubIcon,
    rel: 'me noopener noreferrer',
  },
]

const fieldLabel = 'block text-sm font-medium text-neutral-900 dark:text-neutral-100'
/*
 * legacy.css removes the outline on input:focus, so focus is drawn with a solid
 * ring (brand red, 4.8:1 on white). Borders are neutral-500 to keep the field
 * edge at 3:1 or more in both themes. text-base (16px): iOS Safari zooms the
 * page when a field with smaller text takes focus.
 */
const fieldInput =
  'mt-2 block w-full rounded-lg border border-neutral-500 bg-white px-3.5 py-2.5 text-base text-neutral-900 placeholder:text-neutral-500 transition-shadow duration-150 focus:border-primary-600 focus:ring-2 focus:ring-primary-600 dark:bg-white/[0.03] dark:text-neutral-100 dark:placeholder:text-neutral-500 dark:focus:border-primary-400 dark:focus:ring-primary-400'

const noSubscription = () => () => {}

/** False during SSR and hydration, true once the client has taken over. */
function useHydrated() {
  return useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  )
}

/**
 * The async clipboard API first; some embedded browsers deny clipboard-write,
 * and the legacy selection copy still works there (it must run inside the
 * click handler, which it does).
 */
async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    // select() moves focus into the field, so put it back afterwards for
    // keyboard users.
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const field = document.createElement('textarea')
    field.value = value
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.opacity = '0'
    document.body.appendChild(field)
    field.select()
    try {
      return document.execCommand('copy')
    } catch {
      return false
    } finally {
      field.remove()
      previous?.focus({ preventScroll: true })
    }
  }
}

/**
 * Many recruiters use webmail, where mailto: links open nothing useful, so the
 * address can be copied. Rendered only after hydration, when the click works.
 */
function CopyButton({ value }: { value: string }) {
  const hydrated = useHydrated()
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  if (!hydrated) return null

  const copy = async () => {
    // On failure nothing changes: the address stays visible and the mailto link works.
    if (!(await copyText(value))) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="ml-2 inline-flex shrink-0 items-center rounded-md px-2.5 py-1.5 text-sm font-medium text-neutral-700 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-900 active:translate-y-px dark:text-neutral-300 dark:hover:bg-white/[0.06] dark:hover:text-neutral-100 print:hidden"
      >
        {copied ? 'Copied' : 'Copy'}
        <span className="sr-only"> email address</span>
      </button>
      <span role="status" className="sr-only">
        {copied ? 'Email address copied' : ''}
      </span>
    </>
  )
}

/**
 * Contact hub, rendered by the Footer on every page (id="contact" is the target
 * of the header and hero CTAs). Submission logic and the Formspree payload are
 * unchanged from the Gatsby port; only the presentation and copy changed.
 */
export function ContactForm() {
  const [formData, setFormData] = useState<FormData>(emptyForm)
  const [status, setStatus] = useState<Status>({
    submitting: false,
    submitted: false,
    error: false,
    message: '',
  })

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus({ submitting: true, submitted: false, error: false, message: '' })

    try {
      const response = await fetch('https://formspree.io/f/xanyzbzw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _replyto: formData.email,
          _subject: `Portfolio Contact: ${formData.subject}`,
        }),
      })

      if (response.ok) {
        setStatus({
          submitting: false,
          submitted: true,
          error: false,
          message: "Thanks for your message. I'll get back to you soon.",
        })
        setFormData(emptyForm)

        setTimeout(() => {
          setStatus({
            submitting: false,
            submitted: false,
            error: false,
            message: '',
          })
        }, 5000)
      } else {
        throw new Error('Form submission failed')
      }
    } catch (err) {
      console.error('Form submission error:', err)
      setStatus({
        submitting: false,
        submitted: false,
        error: true,
        message: 'Your message was not sent.',
      })
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-[1.0875rem] py-20 font-geist md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2
            id="contact-title"
            className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 md:text-4xl"
          >
            {contact.heading}
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-neutral-600 dark:text-neutral-400">{contact.intro}</p>

          <ul className="mt-8 border-t border-black/[0.08] dark:border-white/10">
            {contactOptions.map(({ href, label, detail, Icon, rel, copy }) => (
              <li key={href} className="flex items-center border-b border-black/[0.08] dark:border-white/10">
                <a
                  href={href}
                  {...(rel ? { target: '_blank', rel } : {})}
                  className="group flex min-w-0 flex-1 items-center gap-4 rounded-lg py-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-neutral-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-neutral-900 group-hover:text-primary-700 dark:text-neutral-100 dark:group-hover:text-primary-400">
                      {label}
                    </span>
                    <span className="block truncate text-sm text-neutral-600 dark:text-neutral-400">{detail}</span>
                  </span>
                  {rel ? (
                    <>
                      <span className="sr-only"> (opens in a new tab)</span>
                      <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-neutral-500 group-hover:text-primary-700 dark:group-hover:text-primary-400" />
                    </>
                  ) : null}
                </a>
                {copy ? <CopyButton value={copy} /> : null}
              </li>
            ))}
          </ul>
          {/* Time zone helps recruiters in other regions schedule a call. */}
          <p className="mt-5 flex items-center gap-2 !text-sm text-neutral-600 dark:text-neutral-400">
            <MapPinIcon className="h-4 w-4 shrink-0" />
            {contact.location}
          </p>
        </div>

        <div className="lg:col-span-7 print:hidden">
          <form
            onSubmit={handleSubmit}
            aria-labelledby="contact-form-title"
            aria-busy={status.submitting}
            className="rounded-xl border border-black/[0.08] bg-white p-6 dark:border-white/10 dark:bg-white/[0.04] sm:p-8"
          >
            <h3 id="contact-form-title" className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              Send a message
            </h3>
            <p className="mt-1 !text-sm text-neutral-600 dark:text-neutral-400">All fields are required.</p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={fieldLabel}>
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={fieldInput}
                />
              </div>

              <div>
                <label htmlFor="email" className={fieldLabel}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={fieldInput}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className={fieldLabel}>
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className={fieldInput}
                placeholder="A role, a project or a question"
              />
            </div>

            <div className="mt-5">
              <label htmlFor="message" className={fieldLabel}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={formData.message}
                onChange={handleChange}
                className={`${fieldInput} resize-y`}
                placeholder="What are you hiring for, or what are you building?"
              />
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={status.submitting}
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-primary-600 px-5 py-3 text-[15px] font-medium leading-5 text-white transition-colors duration-200 hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status.submitting ? 'Sending...' : 'Send message'}
              </button>

              {/* Both live regions stay mounted so screen readers announce changes. */}
              <div className="min-w-0">
                <p role="status" className="!text-sm text-neutral-700 dark:text-neutral-300">
                  {status.submitted ? status.message : ''}
                </p>
                <p role="alert" className="!text-sm text-primary-700 dark:text-primary-400">
                  {status.error ? (
                    <>
                      {status.message} Please try again, or email me at{' '}
                      <a href={`mailto:${CONTACT.email}`} className="font-medium underline underline-offset-2">
                        {CONTACT.email}
                      </a>
                      .
                    </>
                  ) : null}
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
