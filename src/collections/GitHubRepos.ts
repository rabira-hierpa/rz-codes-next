import type { CollectionConfig } from 'payload'
import { authenticatedOrPublished } from '../lib/access'

export const GitHubRepos: CollectionConfig = {
  slug: 'github-repos',
  labels: { singular: 'GitHub repo', plural: 'GitHub repos' },
  admin: {
    group: 'Content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'language', 'stars', 'featured', 'order'],
    description:
      'Configurable GitHub repositories shown in the "Top starred on GitHub" section on the homepage. Live star and fork counts refresh from GitHub automatically.',
  },
  access: { read: authenticatedOrPublished },
  versions: { drafts: true },
  defaultSort: 'order',
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'Repository name under @rabira-hierpa (e.g. dandii, project-watchdog).',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Optional custom summary. Falls back to the GitHub repository description when empty.',
      },
    },
    {
      name: 'repoUrl',
      type: 'text',
      required: true,
      admin: {
        description: 'Full GitHub repository URL (e.g. https://github.com/rabira-hierpa/dandii).',
      },
    },
    {
      name: 'homepage',
      type: 'text',
      admin: {
        description: 'Optional live demo or documentation URL.',
      },
    },
    {
      name: 'language',
      type: 'text',
      admin: {
        description: 'Primary language badge (auto-enriched from GitHub when empty).',
      },
    },
    {
      name: 'stars',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Fallback star count shown if GitHub API is unreachable.',
      },
    },
    {
      name: 'forks',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Fallback fork count shown if GitHub API is unreachable.',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        description: 'Show this repository on the landing page.',
      },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar' },
    },
  ],
}
