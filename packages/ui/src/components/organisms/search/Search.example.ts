import { Category } from '@repo/core/types'
import { IndexDocument } from '@repo/core/types/search'

const INDEX_NAME = 'website_en'

const makeHit = (overrides: Partial<IndexDocument> & Pick<IndexDocument, 'objectID' | 'title'>): IndexDocument => ({
  type: 'article',
  description: 'A short summary of this article for display in search results.',
  url: `/articles/${overrides.objectID}`,
  categoryName: 'Technology',
  publishedDate: '2024-03-15T09:00:00.000Z',
  author: 'Jane Smith',
  content: 'Full article content used for indexing only.',
  keywords: ['search', 'storybook', 'mock'],
  ...overrides,
})

const manyHits: IndexDocument[] = [
  makeHit({ objectID: '1', title: 'Getting Started with MACH Architecture', categoryName: 'Technology' }),
  makeHit({ objectID: '2', title: 'Headless Commerce: A Complete Guide', categoryName: 'Business' }),
  makeHit({ objectID: '3', title: 'API-First Design Principles', categoryName: 'Technology' }),
  makeHit({ objectID: '4', title: 'Microservices vs Monoliths', categoryName: 'Technology' }),
  makeHit({ objectID: '5', title: 'Cloud-Native Deployment Strategies', categoryName: 'Technology' }),
  makeHit({ objectID: '6', title: 'The Future of Digital Commerce', categoryName: 'Business' }),
  makeHit({ objectID: '7', title: 'Composable Architecture Patterns', categoryName: 'Technology' }),
  makeHit({ objectID: '8', title: 'Developer Experience in 2024', categoryName: 'Culture' }),
  makeHit({ objectID: '9', title: 'Performance Optimisation for Web Apps', categoryName: 'Technology' }),
  makeHit({ objectID: '10', title: 'Content Management in a Headless World', categoryName: 'Business' }),
  makeHit({ objectID: '11', title: 'Integrating Third-Party Services', categoryName: 'Technology' }),
  makeHit({ objectID: '12', title: 'Team Structures for Digital Transformation', categoryName: 'Culture' }),
]

const fewHits: IndexDocument[] = [
  makeHit({ objectID: '1', title: 'Getting Started with MACH Architecture', categoryName: 'Technology' }),
  makeHit({ objectID: '2', title: 'Headless Commerce: A Complete Guide', categoryName: 'Business' }),
]

const makeAlgoliaResult = (
  hits: IndexDocument[],
  overrides: Record<string, unknown> = {},
): Record<string, unknown> => ({
  index: INDEX_NAME,
  query: 'technology',
  params: 'query=technology&hitsPerPage=10',
  hits,
  nbHits: hits.length,
  nbPages: Math.ceil(hits.length / 10),
  page: 0,
  hitsPerPage: 10,
  processingTimeMS: 1,
  exhaustiveNbHits: true,
  facets: {
    categoryName: { Technology: 8, Business: 3, Culture: 2 },
    type: { article: 12, page: 1 },
  },
  ...overrides,
})

export const mockAlgoliaResponseMany = {
  results: [makeAlgoliaResult(manyHits, { nbHits: 12, nbPages: 2 })],
}

export const mockAlgoliaResponseFew = {
  results: [makeAlgoliaResult(fewHits, { nbHits: 2, nbPages: 1 })],
}

export const mockAlgoliaResponseNoResults = {
  results: [
    makeAlgoliaResult([], {
      nbHits: 0,
      nbPages: 0,
      facets: {},
    }),
  ],
}

export const mockAlgoliaResponseArticles = {
  results: [
    makeAlgoliaResult(
      manyHits.map((h) => ({ ...h, type: 'article' as const })),
      { nbHits: 12, nbPages: 2 },
    ),
  ],
}

export const mockCategories: Category[] = [
  { id: 'cat-1', key: 'technology', title: 'Technology' },
  { id: 'cat-2', key: 'business', title: 'Business' },
  { id: 'cat-3', key: 'culture', title: 'Culture' },
]
