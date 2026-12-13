/** True for sources next.config.ts lets the image optimizer fetch. */
export function canOptimize(src: string): boolean {
  if (src.startsWith('/api/media/file/')) return true
  try {
    const { protocol, hostname } = new URL(src)
    return (
      protocol === 'https:' &&
      (hostname === 'blog.rz-codes.com' || hostname.endsWith('.public.blob.vercel-storage.com'))
    )
  } catch {
    return false
  }
}
