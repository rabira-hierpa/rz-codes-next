'use client'

import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { DesignModal } from './DesignModal'
import { designCategoryOrder, getDesignCategory } from '@/lib/design-categories'

export type DesignsPageDesign = {
  imageUrl: string
  title?: string
  category?: string
}

export type DesignsPageClientProps = {
  designs: DesignsPageDesign[]
}

export function DesignsPageClient({ designs }: DesignsPageClientProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const selectedDesign = selectedIndex !== null ? designs[selectedIndex] : null

  const openModal = (index: number) => {
    setSelectedIndex(index)
  }

  const closeModal = useCallback(() => {
    setSelectedIndex(null)
  }, [])

  const navigateNext = useCallback(() => {
    if (selectedIndex === null || designs.length === 0) return
    setSelectedIndex((selectedIndex + 1) % designs.length)
  }, [selectedIndex, designs.length])

  const navigatePrevious = useCallback(() => {
    if (selectedIndex === null || designs.length === 0) return
    setSelectedIndex((selectedIndex - 1 + designs.length) % designs.length)
  }, [selectedIndex, designs.length])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return

      if (e.key === 'Escape') {
        closeModal()
      } else if (e.key === 'ArrowLeft') {
        navigatePrevious()
      } else if (e.key === 'ArrowRight') {
        navigateNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIndex, closeModal, navigatePrevious, navigateNext])

  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [selectedIndex])

  const copyToClipboard = (url: string) => {
    void navigator.clipboard.writeText(url)
    alert('Link copied to clipboard!')
  }

  const handleShare = async (url: string, index: number) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Check out this design by Rz Codes',
          text: `Amazing design work by Rabra Hierpa - Design ${index + 1}`,
          url,
        })
      } catch {
        copyToClipboard(url)
      }
    } else {
      copyToClipboard(url)
    }
  }

  const handleDownload = (url: string, index: number) => {
    const link = document.createElement('a')
    link.href = url
    link.download = `rz-codes-design-${index + 1}.jpg`
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const groupedDesigns = useMemo(() => {
    const groups = designs.reduce<Record<string, { design: DesignsPageDesign; index: number }[]>>(
      (acc, design, index) => {
        const category = design.category || getDesignCategory(design.imageUrl)
        if (!acc[category]) {
          acc[category] = []
        }
        acc[category].push({ design, index })
        return acc
      },
      {},
    )

    return Object.entries(groups).sort(
      ([a], [b]) => designCategoryOrder(a) - designCategoryOrder(b),
    )
  }, [designs])

  return (
    <>
      <section className="py-16 px-6 md:px-12 lg:px-20 bg-background-light dark:bg-background-dark transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          {groupedDesigns.map(([category, categoryDesigns]) => (
            <div key={category} className="mb-16">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-text-light dark:text-text-dark">
                  {category}
                </h2>
                <span className="px-4 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full text-sm font-semibold">
                  {categoryDesigns.length} designs
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {categoryDesigns.map(({ design, index }) => (
                  <div
                    key={`${design.imageUrl}-${index}`}
                    className="design-card group cursor-pointer relative overflow-hidden rounded-xl bg-surface-light dark:bg-surface-dark shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                    onClick={() => openModal(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        openModal(index)
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Open design ${index + 1}`}
                  >
                    <div className="aspect-[3/4] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={design.imageUrl}
                        alt={design.title || `Design ${index + 1}`}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-4 w-full">
                        <p className="text-white font-semibold text-lg mb-2">
                          {design.title || `Design #${index + 1}`}
                        </p>
                        <div className="flex gap-2">
                          <button className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-md text-sm hover:bg-white/30 transition-colors">
                            View
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              void handleShare(design.imageUrl, index)
                            }}
                            className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-md text-sm hover:bg-white/30 transition-colors"
                          >
                            Share
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="absolute top-3 right-3 px-3 py-1 bg-secondary-600 dark:bg-secondary-500 text-white rounded-full text-xs font-bold shadow-lg">
                      {category}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedDesign && selectedIndex !== null && (
        <DesignModal
          key={selectedIndex}
          design={selectedDesign.imageUrl}
          index={selectedIndex}
          total={designs.length}
          onClose={closeModal}
          onNext={navigateNext}
          onPrevious={navigatePrevious}
          onShare={() => void handleShare(selectedDesign.imageUrl, selectedIndex)}
          onDownload={() => handleDownload(selectedDesign.imageUrl, selectedIndex)}
        />
      )}
    </>
  )
}
