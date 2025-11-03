import { ref, computed } from "vue";
import { useQuery } from "@tanstack/vue-query";
import type { SearchResult } from "../types";
import { tvMazeApi } from "@/services/api";

export function useSearch() {
  const searchQuery = ref("");

  const {
    data: searchResults,
    isLoading: loading,
    isError,
    error: queryError,
    refetch,
  } = useQuery({
    queryKey: ["search", searchQuery],
    queryFn: () => tvMazeApi.searchShows(searchQuery.value),
    enabled: computed(() => searchQuery.value.trim().length > 0),
    select: (data: SearchResult[]) =>
      data
        .map((result) => result.show)
        .filter((show) => show.image && show.summary),
  });

  const error = computed(() =>
    isError.value ? queryError.value?.message || "Search failed" : null
  );

  const hasResults = computed(() =>
    searchResults.value ? searchResults.value.length > 0 : false
  );

  const hasQuery = computed(() => searchQuery.value.trim().length > 0);

  const searchShows = async (query: string) => {
    if (!query.trim()) {
      searchQuery.value = "";
      return;
    }

    searchQuery.value = query;
  };

  const clearSearch = () => {
    searchQuery.value = "";
  };

  return {
    searchQuery: computed(() => searchQuery.value),
    searchResults: computed(() => searchResults.value || []),
    loading: computed(() => loading.value),
    error,
    hasResults,
    hasQuery,
    searchShows,
    clearSearch,
    refetch,
  };
}
