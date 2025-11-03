<template>
  <div class="min-h-screen bg-surface-900">
    <!-- Back Button -->
    <div
      class="sticky top-16 z-40 bg-surface-900/95 backdrop-blur-sm border-b border-border-primary"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <button
          @click="goBack"
          data-testid="back-button"
          class="flex items-center space-x-2 text-content-secondary hover:text-content-primary transition-colors duration-200 group"
        >
          <ArrowLeft
            class="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-200"
          />
          <span class="font-medium">{{ $t("showDetails.back") }}</span>
        </button>
      </div>
    </div>

    <!-- Loading State -->
    <div
      v-if="loading"
      data-testid="loading-indicator"
      class="flex items-center justify-center min-h-screen"
    >
      <LoadingSpinner />
    </div>

    <!-- Error State -->
    <div
      v-else-if="error"
      data-testid="error-message"
      class="flex items-center justify-center min-h-screen"
    >
      <div
        class="bg-red-900/20 border border-red-800 rounded-lg p-6 max-w-md mx-auto"
      >
        <AlertCircle class="w-12 h-12 text-red-400 mx-auto mb-4" />
        <h3 class="text-lg font-semibold text-red-400 mb-2">
          {{ $t("showDetails.failedToLoad") }}
        </h3>
        <p class="text-red-300 mb-4">{{ error }}</p>
        <div class="flex space-x-3">
          <router-link to="/" class="btn-secondary">
            {{ $t("showDetails.goHome") }}
          </router-link>
        </div>
      </div>
    </div>

    <!-- Show Details -->
    <div v-else-if="show" data-testid="show-details" class="animate-fade-in">
      <!-- Hero Section -->
      <section class="relative">
        <!-- Background Image -->
        <div v-if="show.image" class="absolute inset-0 z-0">
          <img
            :src="show.image.original"
            :alt="show.name"
            class="w-full h-full object-cover"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-surface-900 via-surface-900/80 to-surface-900/40"
          ></div>
        </div>

        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <!-- Poster -->
            <div class="lg:col-span-1">
              <div class="sticky top-24">
                <div class="aspect-[3/4] rounded-xl overflow-hidden shadow-2xl">
                  <img
                    v-if="show.image"
                    :src="show.image.original"
                    :alt="show.name"
                    class="w-full h-full object-cover"
                  />
                  <div
                    v-else
                    class="w-full h-full bg-surface-700 flex items-center justify-center"
                    data-testid="image-placeholder"
                  >
                    <ImageIcon class="w-16 h-16 text-content-tertiary" />
                  </div>
                </div>
              </div>
            </div>

            <!-- Details -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Title and Rating -->
              <div>
                <h1
                  class="text-4xl sm:text-5xl font-bold text-content-primary mb-4"
                >
                  {{ show.name }}
                </h1>

                <div class="flex flex-wrap items-center gap-4 mb-6">
                  <div
                    v-if="show.rating?.average"
                    data-testid="rating"
                    class="flex items-center space-x-2 bg-surface-800/80 backdrop-blur-sm px-4 py-2 rounded-lg"
                  >
                    <Star class="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span class="text-content-primary font-semibold">{{
                      show.rating.average.toFixed(1)
                    }}</span>
                    <span class="text-content-secondary">/10</span>
                  </div>

                  <span
                    v-if="show.premiered"
                    class="bg-surface-800/80 backdrop-blur-sm px-4 py-2 rounded-lg text-content-primary"
                  >
                    {{ new Date(show.premiered).getFullYear() }}
                  </span>

                  <span
                    v-if="show.status"
                    class="bg-surface-800/80 backdrop-blur-sm px-4 py-2 rounded-lg text-content-primary capitalize"
                  >
                    {{ show.status.toLowerCase() }}
                  </span>

                  <span
                    v-if="show.runtime"
                    class="bg-surface-800/80 backdrop-blur-sm px-4 py-2 rounded-lg text-content-primary"
                  >
                    {{ show.runtime }} {{ $t("common.min") }}
                  </span>
                </div>

                <!-- Genres -->
                <div class="flex flex-wrap gap-2 mb-6">
                  <span
                    v-for="genre in show.genres"
                    :key="genre"
                    class="px-3 py-1 bg-primary-600/20 border border-primary-500/30 text-primary-300 rounded-full text-sm font-medium"
                  >
                    {{ genre }}
                  </span>
                </div>
              </div>

              <!-- Summary -->
              <div v-if="show.summary">
                <h2 class="text-2xl font-bold text-content-primary mb-4">
                  {{ $t("showDetails.overview") }}
                </h2>
                <div
                  class="text-content-secondary text-lg leading-relaxed prose prose-invert max-w-none"
                  v-html="show.summary"
                  data-testid="prose"
                />
              </div>

              <!-- Show Info -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div class="space-y-4">
                  <h3 class="text-xl font-bold text-content-primary">
                    {{ $t("showDetails.showInformation") }}
                  </h3>

                  <div v-if="show.network || show.webChannel" class="space-y-2">
                    <dt class="text-content-tertiary font-medium">
                      {{ $t("showDetails.network") }}
                    </dt>
                    <dd class="text-content-primary">
                      {{ show.network?.name || show.webChannel?.name }}
                      <span
                        v-if="show.network?.country"
                        class="text-content-secondary"
                      >
                        ({{ show.network.country.name }})
                      </span>
                    </dd>
                  </div>

                  <div v-if="show.schedule?.days?.length" class="space-y-2">
                    <dt class="text-content-tertiary font-medium">
                      {{ $t("showDetails.schedule") }}
                    </dt>
                    <dd class="text-content-primary">
                      {{ show.schedule.days.join(", ") }}
                      <span
                        v-if="show.schedule.time"
                        class="text-content-secondary"
                      >
                        {{ $t("showDetails.at") }} {{ show.schedule.time }}
                      </span>
                    </dd>
                  </div>

                  <div v-if="show.language" class="space-y-2">
                    <dt class="text-content-tertiary font-medium">
                      {{ $t("showDetails.language") }}
                    </dt>
                    <dd class="text-content-primary">{{ show.language }}</dd>
                  </div>

                  <div v-if="show.type" class="space-y-2">
                    <dt class="text-content-tertiary font-medium">
                      {{ $t("showDetails.type") }}
                    </dt>
                    <dd class="text-content-primary">{{ show.type }}</dd>
                  </div>
                </div>

                <div v-if="episodes.length > 0" class="space-y-4">
                  <h3 class="text-xl font-bold text-content-primary">
                    {{ $t("showDetails.episodes") }}
                  </h3>
                  <div
                    class="bg-surface-800/50 backdrop-blur-sm rounded-lg p-4"
                  >
                    <div class="text-3xl font-bold text-primary-400 mb-1">
                      {{ episodes.length }}
                    </div>
                    <div class="text-content-secondary">
                      {{ $t("home.totalEpisodes") }}
                    </div>
                  </div>
                </div>
              </div>

              <!-- Cast -->
              <div v-if="cast.length > 0" class="space-y-6">
                <h3 class="text-2xl font-bold text-content-primary">
                  {{ $t("showDetails.cast") }}
                </h3>
                <div
                  class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                >
                  <div
                    v-for="member in cast"
                    :key="member.person.id"
                    class="text-center"
                    data-testid="cast-member"
                  >
                    <div
                      class="aspect-square rounded-lg overflow-hidden mb-2 bg-surface-700"
                    >
                      <img
                        v-if="member.person.image"
                        :src="member.person.image.medium"
                        :alt="member.person.name"
                        class="w-full h-full object-cover"
                      />
                      <div
                        v-else
                        class="w-full h-full flex items-center justify-center"
                      >
                        <User class="w-8 h-8 text-content-tertiary" />
                      </div>
                    </div>
                    <h4 class="text-content-primary font-medium text-sm mb-1">
                      {{ member.person.name }}
                    </h4>
                    <p class="text-content-tertiary text-xs">
                      {{ member.character.name }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- External Links -->
              <div
                v-if="show.officialSite || show.externals?.imdb"
                class="space-y-4"
              >
                <h3 class="text-xl font-bold text-content-primary">
                  {{ $t("showDetails.externalLinks") }}
                </h3>
                <div class="flex flex-wrap gap-3">
                  <a
                    v-if="show.officialSite"
                    :href="show.officialSite"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-primary flex items-center space-x-2"
                  >
                    <ExternalLink class="w-4 h-4" />
                    <span>{{ $t("showDetails.officialSite") }}</span>
                  </a>
                  <a
                    v-if="show.externals?.imdb"
                    :href="`https://www.imdb.com/title/${show.externals.imdb}`"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-secondary flex items-center space-x-2"
                  >
                    <ExternalLink class="w-4 h-4" />
                    <span>IMDb</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  Star,
  ImageIcon,
  User,
  ExternalLink,
  AlertCircle,
  ArrowLeft,
} from "lucide-vue-next";
import { useShowDetails } from "../composables/useShowDetails";
import LoadingSpinner from "../../shared/components/LoadingSpinner.vue";

interface Props {
  id: string;
}

const props = defineProps<Props>();
const route = useRoute();
const router = useRouter();

const showId = computed(() => Number(props.id || route.params.id));

const { show, episodes, cast, loading, error } = useShowDetails(showId.value);

const goBack = () => {
  if (window.history.length > 1) {
    router.back();
  } else {
    router.push("/");
  }
};
</script>
