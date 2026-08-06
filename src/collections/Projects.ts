import type { CollectionConfig } from 'payload'
import { authenticatedOrPublished } from '../lib/access'
import { accentOptions } from '../lib/theme-options'

/**
 * Two sources merge into this one collection:
 *   - projects.json (21 rows) -> the /projects grid
 *   - the hardcoded array in FeaturedGISProjects.js (2 rows) -> the rich
 *     featured cards at the top of /projects
 *
 * They render through completely different components, but making them two
 * collections would mean two things called "projects". Instead `featured` flips
 * on the `featuredDetail` group, which stays hidden for the other 21 rows.
 */
export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'featured', 'order'],
    description: 'GIS projects. Tick "Featured" for the rich cards at the top of /projects.',
  },
  access: { read: authenticatedOrPublished },
  versions: { drafts: true },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', required: true, unique: true },
    { name: 'description', type: 'textarea', required: true },
    { name: 'url', type: 'text', admin: { description: 'Live map or web app.' } },
    { name: 'data', type: 'text', admin: { description: 'Link to the underlying dataset.' } },
    { name: 'imageUrl', type: 'text' },
    { name: 'thumbnailUrl', type: 'text' },
    { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Overrides Image URL.' } },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'value', type: 'text', required: true }],
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Shows this project as a large detail card at the top of /projects.',
      },
    },
    {
      name: 'featuredDetail',
      type: 'group',
      admin: {
        condition: (data) => Boolean(data?.featured),
        description: 'Only used for featured projects.',
      },
      fields: [
        { name: 'subtitle', type: 'text' },
        {
          name: 'longDescription',
          type: 'textarea',
          admin: { description: 'Multi-paragraph body. Bullet lines starting with • are preserved.' },
        },
        {
          name: 'technologies',
          type: 'array',
          fields: [{ name: 'value', type: 'text', required: true }],
        },
        {
          name: 'highlights',
          type: 'array',
          fields: [{ name: 'value', type: 'text', required: true }],
        },
        { name: 'github', type: 'text' },
        { name: 'thesis', type: 'text', admin: { description: 'PDF link, if this is research.' } },
        { name: 'demo', type: 'text' },
        {
          name: 'type',
          type: 'select',
          options: [
            { label: 'Thesis', value: 'thesis' },
            { label: 'Research', value: 'research' },
          ],
        },
        {
          name: 'accent',
          type: 'select',
          options: accentOptions,
          defaultValue: 'primary',
          admin: {
            description:
              'Card accent colour. Constrained on purpose — free text here would be purged by Tailwind and render unstyled.',
          },
        },
      ],
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
