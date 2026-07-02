import { Category } from '@repo/core/types'

import { GoogleMapProps } from './GoogleMap'

const category1: Category = {
  id: 'cat1',
  key: 'category-1',
  title: 'Category 1',
  link: {
    title: 'Category 1 page',
    href: '/',
  },
}

const category2: Category = {
  id: 'cat2',
  key: 'category-2',
  title: 'Category 2',
  link: {
    title: 'Category 2 page',
    href: '/',
  },
}

const category3: Category = {
  id: 'cat3',
  key: 'category-3',
  title: 'Category 3 with a long name that wraps',
  link: {
    title: 'Category 3 page',
    href: '/',
  },
}

export const NO_LOCATIONS: GoogleMapProps = {
  locations: [],
}

export const CLUSTERING_AND_MULTI_CATEGORY_EXAMPLE: GoogleMapProps = {
  locations: [
    {
      title: 'AKQA Melbourne Studio',
      body: `AKQA's Melbourne studio is located across the road from the Shrine of Rememberance on St. Kilda Road.`,
      category: category1,
      position: { lat: -37.832280243988336, lng: 144.9707499163513 },
      linkTitle: 'Custom link title',
    },
    {
      title: 'AKQA Content Starter',
      body: `AKQA Content Starter is located in the heart of the city.`,
      category: category1,
      position: { lat: -37.81515408746736, lng: 144.96828932139223 },
    },
    {
      title: 'Sydney',
      category: category2,
      body: `This is the middle of the Sydney CBD.`,
      position: { lat: -33.867487758982, lng: 151.2069903411102 },
    },
  ],
}

export const SINGLE_CATEGORY_EXAMPLE: GoogleMapProps = {
  locations: CLUSTERING_AND_MULTI_CATEGORY_EXAMPLE.locations.filter((l) => l.category === category1),
}

export const WHOLE_WORLD_EXAMPLE: GoogleMapProps = {
  locations: CLUSTERING_AND_MULTI_CATEGORY_EXAMPLE.locations.concat([
    {
      title: 'Japanese Imperial Palace',
      category: category3,
      body: `The Japanese Imperial Palace is a palace complex in central Tokyo, Japan. It is the seat of the Emperor of Japan, and the residence of the Emperor's son, Emperor Akihito.`,
      position: { lat: 35.652832, lng: 139.839478 },
    },
    {
      title: 'Parthenon',
      category: category3,
      body: `The Parthenon is a former temple complex in Athens, Greece. It was the seat of Athens' ancient Athenian Empire, and is now a museum.`,
      position: { lat: 37.97918, lng: 23.71631 },
    },
    {
      title: 'The Eiffel Tower',
      category: category3,
      body: `The Eiffel Tower is a wrought iron lattice tower on the Champ de Mars in Paris, France.`,
      position: { lat: 48.85837, lng: 2.29448 },
    },
    {
      title: 'Mount Rushmore',
      category: category3,
      body: `Mount Rushmore is a mountain in the American state of South Dakota.`,
      position: { lat: 46.87965, lng: -103.45952 },
    },
  ]),
}
