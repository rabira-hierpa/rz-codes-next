import type { CollectionConfig } from 'payload'
import { authenticatedOrPublished } from '../lib/access'
import { accentOptions } from '../lib/theme-options'
import { iconKeyOptions } from '../icons'

export const Expertise: CollectionConfig = {
  slug: 'expertise',
  labels: { singular: 'Expertise card', plural: 'Expertise' },
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'accent', 'order'],
    description: 'The "My Expertise" cards on the homepage.',
  },
  access: { read: authenticatedOrPublished },
  versions: { drafts: true },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', required: true, unique: true },
    { name: 'description', type: 'textarea', required: true },
    {
      name: 'iconKey',
      type: 'select',
      required: true,
      options: iconKeyOptions,
      defaultValue: 'code',
      admin: {
        description:
          'Icons are SVG components in src/icons — pick one by name. A genuinely new icon is a code change, which is correct: it is a design decision.',
      },
    },
    {
      name: 'accent',
      type: 'select',
      required: true,
      options: accentOptions,
      defaultValue: 'primary',
      admin: {
        description:
          'Icon colour. Constrained on purpose: a free-text Tailwind class stored in the database gets purged at build time and renders unstyled, with no error.',
      },
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
