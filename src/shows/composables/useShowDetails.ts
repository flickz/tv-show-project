import { computed } from "vue";
import { useQuery } from "@tanstack/vue-query";
import { tvMazeApi } from "@/services/api";

export function useShowDetails(id: number) {
  const {
    data: show,
    isLoading: showLoading,
    isError: showError,
    error: showErrorMessage,
  } = useQuery({
    queryKey: ["show", id],
    queryFn: () => tvMazeApi.getShow(id),
    enabled: computed(() => !!id),
  });

  const { data: episodes, isLoading: episodesLoading } = useQuery({
    queryKey: ["show-episodes", id],
    queryFn: () => tvMazeApi.getShowEpisodes(id),
    enabled: computed(() => !!id),
  });

  const { data: cast, isLoading: castLoading } = useQuery({
    queryKey: ["show-cast", id],
    queryFn: () => tvMazeApi.getShowCast(id),
    enabled: computed(() => !!id),
    select: (data: any[]) => data.slice(0, 10),
  });

  const loading = computed(
    () => showLoading.value || episodesLoading.value || castLoading.value
  );

  const error = computed(() =>
    showError.value
      ? showErrorMessage.value?.message || "Failed to fetch show details"
      : null
  );

  return {
    show: computed(() => show.value || null),
    episodes: computed(() => episodes.value || []),
    cast: computed(() => cast.value || []),
    loading,
    error,
  };
}
