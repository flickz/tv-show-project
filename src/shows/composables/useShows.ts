import { computed, Ref } from "vue";
import { useQuery } from "@tanstack/vue-query";
import type { Show, Genre } from "../types";
import { tvMazeApi } from "@/services/api";

export const useShows = (page: number | Ref<number>) => {
  const currentPage = computed(() =>
    typeof page === "number" ? page : page.value
  );

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["shows", currentPage],
    queryFn: () => tvMazeApi.getShows(currentPage.value),
    select: (data: Show[]) => data.filter((show) => show.image && show.summary),
  });

  const showsById = computed(() => {
    return (data.value ?? []).reduce((acc, show) => {
      acc[show.id] = show;
      return acc;
    }, {} as Record<number, Show>);
  });

  const genres = computed<Genre>(() => {
    const genreMap = new Map<string, Show[]>();

    data.value?.forEach((show) => {
      if (show.genres && show.genres.length > 0) {
        show.genres.forEach((genre) => {
          if (!genreMap.has(genre)) {
            genreMap.set(genre, []);
          }
          genreMap.get(genre)!.push(show);
        });
      }
    });

    return Array.from(genreMap.entries())
      .map(([name, shows]) => ({
        name,
        shows: shows.sort((a, b) => {
          const ratingA = a.rating?.average || 0;
          const ratingB = b.rating?.average || 0;
          return ratingB - ratingA;
        }),
      }))
      .sort((a, b) => a.name.localeCompare(b.name))
      .reduce((acc, genre) => {
        acc[genre.name] = genre.shows.map((show) => show.id);
        return acc;
      }, {} as Genre);
  });

  return {
    showsCount: computed(() => data.value?.length || 0),
    showsById,
    genres,
    isLoading,
    isError,
    error,
    refetch,
    totalPages: 50, // @tvMaze api does not provide total pages, so we hardcode it
  };
};
