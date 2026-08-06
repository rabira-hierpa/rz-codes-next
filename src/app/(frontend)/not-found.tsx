import type { Metadata } from 'next'
import { NotFoundSection } from '@/components/sections/NotFoundSection/NotFoundSection'

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you are looking for does not exist or has been moved.',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return <NotFoundSection />
}
