import type { CollectionConfig } from 'payload'
import { authenticatedOrPublished } from '../lib/access'

export const Companies: CollectionConfig = {
  slug: 'companies',
  admin: {
    group: 'Content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'url', 'order'],
    description: 'Logos in the "Companies I\'ve worked with" strip on /about.',
  },
  access: { read: authenticatedOrPublished },
  versions: { drafts: true },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true, unique: true },
    { name: 'logoUrl', type: 'text' },
    { name: 'logo', type: 'upload', relationTo: 'media', admin: { description: 'Overrides Logo URL.' } },
    {
      name: 'url',
      type: 'text',
      admin: { description: 'Company website. Leave blank to render the logo without a link.' },
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
