import type { Show, SearchResult } from "@/shows/types";

export const mockShow: Show = {
  id: 1,
  name: "Test Show",
  type: "Scripted",
  language: "English",
  genres: ["Drama", "Action"],
  status: "Running",
  runtime: 60,
  averageRuntime: 60,
  premiered: "2020-01-01",
  ended: null,
  officialSite: "https://example.com",
  schedule: {
    time: "21:00",
    days: ["Monday"],
  },
  rating: {
    average: 8.5,
  },
  weight: 95,
  network: {
    id: 1,
    name: "Test Network",
    country: {
      name: "United States",
      code: "US",
      timezone: "America/New_York",
    },
    officialSite: "https://network.com",
  },
  webChannel: null,
  dvdCountry: null,
  externals: {
    tvdb: 123456,
    thetvdb: 123456,
    imdb: "tt1234567",
  },
  image: {
    medium: "https://example.com/image-medium.jpg",
    original: "https://example.com/image-original.jpg",
  },
  summary: "<p>This is a test show summary.</p>",
  updated: 1640995200,
};

export const mockShows: Show[] = [
  mockShow,
  {
    ...mockShow,
    id: 2,
    name: "Another Show",
    genres: ["Comedy"],
    rating: { average: 7.2 },
  },
  {
    ...mockShow,
    id: 3,
    name: "Third Show",
    genres: ["Thriller", "Mystery"],
    rating: { average: 9.1 },
  },
];

export const mockSearchResults: SearchResult[] = [
  {
    score: 0.95,
    show: mockShow,
  },
  {
    score: 0.87,
    show: mockShows[1],
  },
];

export const mockEpisodes = [
  {
    id: 1,
    name: "Pilot",
    season: 1,
    number: 1,
    airdate: "2020-01-01",
    runtime: 60,
    summary: "<p>The pilot episode.</p>",
  },
  {
    id: 2,
    name: "Episode 2",
    season: 1,
    number: 2,
    airdate: "2020-01-08",
    runtime: 60,
    summary: "<p>The second episode.</p>",
  },
];

export const mockCast = [
  {
    person: {
      id: 1,
      name: "John Doe",
      image: {
        medium: "https://example.com/actor1.jpg",
        original: "https://example.com/actor1-large.jpg",
      },
    },
    character: {
      id: 1,
      name: "Main Character",
    },
  },
  {
    person: {
      id: 2,
      name: "Jane Smith",
      image: {
        medium: "https://example.com/actor2.jpg",
        original: "https://example.com/actor2-large.jpg",
      },
    },
    character: {
      id: 2,
      name: "Supporting Character",
    },
  },
];
