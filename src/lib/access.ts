import type { Access } from 'payload'

/**
 * Public reads see published docs only. Authenticated users (admin) see everything.
 *
 * Required whenever `versions.drafts` is on — `read: () => true` would leak
 * unpublished edits via REST/GraphQL to anonymous clients.
 */
export const authenticatedOrPublished: Access = ({ req: { user } }) => {
  if (user) return true
  return { _status: { equals: 'published' } }
}
