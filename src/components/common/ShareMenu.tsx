'use client'

import React, { useState } from 'react'

import { shareTargets } from '@/lib/share'

export type ShareMenuProps = {
  /** Site path to share, e.g. "/apps?app=nota#app-nota". Defaults to the current page. */
  path?: string
  /** Sentence pre-filled in the post. */
  text: string
  label?: string
  className?: string
  children?: React.ReactNode
}

const item =
  'flex min-h-11 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 px-3 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors'

export function ShareMenu({ path, text, label = 'Share', className, children }: ShareMenuProps) {
  const [url, setUrl] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const open = () => {
    setCopied(false)
    setUrl(path ? new URL(path, window.location.origin).toString() : window.location.href)
  }

  const copy = async () => {
    if (!url) return
    await navigator.clipboard.writeText(url)
    setCopied(true)
  }

  return (
    // Cards and lightboxes around this button have their own click and key handlers.
    <span
      className="contents"
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <button type="button" onClick={open} className={className} aria-haspopup="dialog">
        {children ?? label}
      </button>

      {url ? (
        <dialog
          ref={(el) => {
            if (el && !el.open) el.showModal()
          }}
          onClose={() => setUrl(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) setUrl(null)
          }}
          aria-label="Share"
          className="m-auto w-[min(22rem,calc(100vw-2rem))] cursor-auto rounded-2xl bg-white p-0 text-left text-gray-900 shadow-2xl backdrop:bg-black/60 dark:bg-gray-900 dark:text-gray-100"
        >
          <div className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-lg font-bold">Share</p>
              <button
                type="button"
                onClick={() => setUrl(null)}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-2xl hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <p className="mb-4 break-all text-sm text-gray-600 dark:text-gray-400">{url}</p>
            <div className="grid grid-cols-2 gap-2">
              {shareTargets(url, text).map((target) => (
                <a
                  key={target.name}
                  href={target.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={item}
                >
                  {target.name}
                </a>
              ))}
              <button type="button" onClick={() => void copy()} className={item}>
                <span aria-live="polite">{copied ? 'Copied' : 'Copy link'}</span>
              </button>
              {typeof navigator.share === 'function' ? (
                <button
                  type="button"
                  // Rejects when the visitor dismisses the sheet; nothing to do then.
                  onClick={() => void navigator.share({ title: text, url }).catch(() => {})}
                  className={item}
                >
                  More options
                </button>
              ) : null}
            </div>
          </div>
        </dialog>
      ) : null}
    </span>
  )
}
