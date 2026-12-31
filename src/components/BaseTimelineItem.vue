<script setup lang="ts">
import { ref, watch } from "vue";

interface Props {
  title: string;
  organization: string;
  period: string;
  image?: string;
  location?: string;
  employmentType?: "Full-Time" | "Contract" | "Internship";
  description?: string;
}

const props = defineProps<Props>();
const imageFailed = ref(false);

watch(() => props.image, () => {
  imageFailed.value = false;
});

const initials = props.organization
  .split(/\s+/)
  .filter(Boolean)
  .slice(0, 2)
  .map((word) => word[0])
  .join("")
  .toUpperCase();
</script>

<template>
  <li class="relative pb-7 pl-10 last:pb-0 before:absolute before:bottom-0 before:left-[0.6875rem] before:top-5 before:w-0.5 before:bg-air-force-blue/55 last:before:hidden">
    <span class="absolute left-0 top-1.5 z-10 flex size-6 items-center justify-center rounded-full border-2 border-space-indigo bg-bone" aria-hidden="true">
      <span class="size-2 rounded-full bg-air-force-blue" />
    </span>

    <article class="grid gap-4 rounded-card border-retro bg-parchment p-5 shadow-retro sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-5 sm:p-6">
      <div
        class="flex size-16 items-center justify-center overflow-hidden rounded-control border-2 border-space-indigo bg-bone font-display text-sm font-bold text-space-indigo"
        :class="image && !imageFailed ? 'timeline-logo-surface' : ''"
      >
        <img
          v-if="image && !imageFailed"
          :src="image"
          :alt="`Logo ${organization}`"
          class="h-full w-full object-contain"
          loading="lazy"
          @error="imageFailed = true"
        />
        <span v-else aria-hidden="true">{{ initials }}</span>
      </div>

      <div class="grid min-w-0 gap-2">
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h4 class="min-w-0 flex-1 break-words font-display text-lg font-bold leading-snug text-space-indigo sm:text-xl">
            {{ title }}
          </h4>
          <span class="rounded-pill border-2 border-air-force-blue px-3 py-1 font-body text-xs font-semibold text-secondary-text">
            {{ period }}
          </span>
        </div>
        <p class="font-body text-base font-medium text-secondary-text">{{ organization }}</p>
        <div v-if="employmentType || location" class="flex flex-wrap gap-2 pt-1">
          <span
            v-if="employmentType"
            class="rounded-pill border border-space-indigo/25 bg-bone px-3 py-1 font-body text-xs font-medium text-secondary-text"
          >
            {{ employmentType }}
          </span>
          <span
            v-if="location"
            class="rounded-pill border border-space-indigo/25 bg-bone px-3 py-1 font-body text-xs font-medium text-secondary-text"
          >
            {{ location }}
          </span>
        </div>
        <p v-if="description" class="pt-1 font-body text-sm leading-relaxed text-secondary-text sm:text-base">{{ description }}</p>
      </div>
    </article>
  </li>
</template>

<style>
.timeline-logo-surface {
  background-color: #fff;
}
</style>
