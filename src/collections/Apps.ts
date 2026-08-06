import type { CollectionConfig } from 'payload'
import { authenticatedOrPublished } from '../lib/access'

export const Apps: CollectionConfig = {
  slug: 'apps',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'appType', 'discontinued', 'order'],
    description: 'The cards on /apps. Also feeds the "15+ Apps" panel on the homepage carousel.',
  },
  access: { read: authenticatedOrPublished },
  versions: { drafts: true },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', required: true, unique: true },
    { name: 'description', type: 'textarea', required: true },
    {
      name: 'imageUrl',
      type: 'text',
      admin: {
        description:
          'Screenshot URL. Legacy records point at blog.rz-codes.com; use the Image upload below for anything new.',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Takes precedence over Image URL when set.' },
    },
    {
      name: 'appType',
      type: 'select',
      required: true,
      defaultValue: 'web',
      options: [
        { label: 'Location-based', value: 'location' },
        { label: 'Web application', value: 'web' },
      ],
      admin: { description: 'Drives the filter buttons and the stat counts on /apps.' },
    },
    { name: 'demo', type: 'text', admin: { description: 'Live URL. Renders the "Live Demo" button.' } },
    { name: 'link', type: 'text', admin: { description: 'Source repository. Renders the "Code" button.' } },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'value', type: 'text', required: true }],
      admin: { description: 'Tech stack pills. Also counted for the "Technologies" stat.' },
    },
    {
      name: 'discontinued',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Greys the card out and marks it archived.' },
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
