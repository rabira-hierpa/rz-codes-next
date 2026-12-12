export type ShareTarget = { name: string; href: string }

/** Plain share links, so sharing needs no third-party script or tracker. */
export function shareTargets(url: string, text: string): ShareTarget[] {
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(text)

  return [
    { name: 'X', href: `https://twitter.com/intent/tweet?url=${u}&text=${t}&via=rzcodes` },
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { name: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}` },
    { name: 'Telegram', href: `https://t.me/share/url?url=${u}&text=${t}` },
    { name: 'Email', href: `mailto:?subject=${t}&body=${u}` },
  ]
}
