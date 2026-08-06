import type { CollectionConfig } from 'payload'
import { authenticatedOrPublished } from '../lib/access'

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
  access: { read: authenticatedOrPublished },
  versions: { drafts: true },
  defaultSort: 'order',
  fields: [
    {
      name: 'externalKey',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description:
          'Stable seed key: role__company__period. Unique so re-seeding cannot duplicate rows.',
        position: 'sidebar',
      },
    },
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
