/**
 * Twitter/X card image. Same artwork as the Open Graph image.
 *
 * Next.js reads `alt`, `size` and `contentType` from this file statically, so
 * they must be literal exports here rather than re-exports (re-exporting them
 * from another module is not supported for route segment config).
 * Docs: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image#twitter-image
 */
import OpenGraphImage from './opengraph-image'

export const alt = 'Rabra Hierpa: Software Engineer & GIS Developer (rzcodes.com)'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default OpenGraphImage
