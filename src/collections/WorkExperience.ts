import type { CollectionConfig } from 'payload'

export const WorkExperience: CollectionConfig = {
  slug: 'work-experience',
  labels: { singular: 'Work experience', plural: 'Work experience' },
  admin: {
    group: 'Content',
    useAsTitle: 'role',
    defaultColumns: ['role', 'company', 'period', 'order'],
    description:
      'The timeline on /my-journey. Order controls top-to-bottom position; the timeline alternates left/right automatically.',
  },
  access: { read: () => true },
  versions: { drafts: true },
  defaultSort: 'order',
  fields: [
    { name: 'role', type: 'text', required: true },
    { name: 'company', type: 'text', required: true },
    { name: 'location', type: 'text' },
    {
      name: 'period',
      type: 'text',
      admin: { description: 'Free text, e.g. "2022 - 2025" or "2025 - Present".' },
    },
    {
      name: 'type',
      type: 'text',
      admin: { description: 'Badge above the role, e.g. Full-Time, Contract, Freelance.' },
    },
    { name: 'description', type: 'textarea' },
    {
      name: 'achievements',
      type: 'array',
      fields: [{ name: 'value', type: 'text', required: true }],
      admin: { description: 'Bulleted list inside the card.' },
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
