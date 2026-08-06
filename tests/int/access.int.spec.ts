import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'
import { describe, it, beforeAll, afterAll, expect } from 'vitest'

let payload: Payload
let draftId: number | string

describe('published-only public read', () => {
  beforeAll(async () => {
    payload = await getPayload({ config })

    const created = await payload.create({
      collection: 'apps',
      data: {
        title: `__draft-access-test-${Date.now()}`,
        description: 'Should not be visible anonymously',
        appType: 'web',
        order: 99999,
        _status: 'draft',
      },
      draft: true,
      overrideAccess: true,
    })
    draftId = created.id
  })

  afterAll(async () => {
    if (draftId != null) {
      await payload.delete({
        collection: 'apps',
        id: draftId,
        overrideAccess: true,
      })
    }
  })

  it('anonymous Local API find excludes drafts', async () => {
    const result = await payload.find({
      collection: 'apps',
      where: { id: { equals: draftId } },
      overrideAccess: false,
      user: undefined,
    })
    expect(result.totalDocs).toBe(0)
  })

  it('overrideAccess still sees the draft', async () => {
    const result = await payload.find({
      collection: 'apps',
      where: { id: { equals: draftId } },
      overrideAccess: true,
    })
    expect(result.totalDocs).toBe(1)
  })
})
