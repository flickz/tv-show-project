import axios from "axios";
import type { SearchResult, Show } from "@/shows/types";

const API_BASE_URL = "https://api.tvmaze.com";

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const tvMazeApi = {
  searchShows: async (query: string): Promise<SearchResult[]> => {
    const response = await api.get(
      `/search/shows?q=${encodeURIComponent(query)}`
    );
    return response.data;
  },

  getShow: async (id: number): Promise<Show> => {
    const response = await api.get(`/shows/${id}`);
    return response.data;
  },

  getShows: async (page: number = 0): Promise<Show[]> => {
    const response = await api.get(`/shows?page=${page}`);
    return response.data;
  },

  getShowCast: async (id: number) => {
    const response = await api.get(`/shows/${id}/cast`);
    return response.data;
  },

  getShowEpisodes: async (id: number) => {
    const response = await api.get(`/shows/${id}/episodes`);
    return response.data;
  },
};
