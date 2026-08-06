import type { CollectionConfig } from 'payload'
import { authenticatedOrPublished } from '../lib/access'
import {
  designCategoryOptions,
  designCategoryOrder,
  titleFromImageUrl,
} from '../lib/design-categories'

export const Designs: CollectionConfig = {
  slug: 'designs',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'order'],
    description:
      'The /designs gallery. Category drives which section an image appears under; it is derived from the filename at seed time.',
  },
  access: { read: authenticatedOrPublished },
  versions: { drafts: true },
  defaultSort: 'order',
  hooks: {
    beforeChange: [
      ({ data }) => {
        // Designs have no title in the source data. Without deriving one, the
        // admin list view falls back to document IDs — 50 rows of UUIDs.
        if (!data.title && data.imageUrl) data.title = titleFromImageUrl(data.imageUrl)
        if (data.category) data.categoryOrder = designCategoryOrder(data.category)
        return data
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      admin: { description: 'Auto-derived from the filename if left blank.' },
    },
    {
      name: 'imageUrl',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description:
          'The natural key for this collection — seeding upserts on it, because designs have no id or title in the source data.',
      },
    },
    { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Overrides Image URL.' } },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: designCategoryOptions,
      defaultValue: 'Other Designs',
      admin: {
        description:
          'Constrained to the seven categories the Gatsby page derived from filenames. Free text here would fragment the page into one-item sections.',
      },
    },
    {
      name: 'categoryOrder',
      type: 'number',
      admin: { readOnly: true, position: 'sidebar', description: 'Set automatically from Category.' },
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
