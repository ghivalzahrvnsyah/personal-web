<script setup lang="ts">
import { ref } from "vue";
import BaseSkeleton from "@/components/BaseSkeleton.vue";
import BaseTimelineItem from "@/components/BaseTimelineItem.vue";
import SectionWrapper from "@/layout/SectionWrapper.vue";
import { useProfile } from "@/features/profile/composables/useProfile";

const { profile, timeline, isLoading } = useProfile();
const aboutPhotoFailed = ref(false);

function handleAboutPhotoError(event: Event) {
  aboutPhotoFailed.value = true;
  console.error("Failed to load about profile photo:", (event.currentTarget as HTMLImageElement).src);
}
</script>

<template>
  <SectionWrapper id="about" background="bone" label="About" wide>
    <div class="grid gap-16 py-8 sm:gap-20 sm:py-12 lg:gap-24 lg:py-16">
      <div class="grid items-center gap-10 lg:grid-cols-[minmax(16rem,0.75fr)_minmax(0,1.25fr)] lg:gap-16 xl:gap-24">
        <div class="relative mx-auto aspect-square w-full max-w-[17rem] shrink-0 sm:max-w-[19rem] lg:mx-0 lg:max-w-about-art" data-scroll-reveal>
          <div class="absolute right-0 top-0 flex h-[14rem] w-[12rem] items-center justify-center overflow-hidden rounded-card border-retro bg-parchment font-body text-sm text-secondary-text shadow-retro-lg sm:h-[16rem] sm:w-[14rem] lg:h-about-photo-height lg:w-about-photo-width">
            <BaseSkeleton v-if="isLoading" role="status" aria-label="Memuat foto formal" class="h-full w-full rounded-card" />
            <img
              v-else-if="profile.aboutPhoto && !aboutPhotoFailed"
              :src="profile.aboutPhoto"
              alt="Foto formal"
              class="h-full w-full object-cover"
              loading="lazy"
              @error="handleAboutPhotoError"
            />
            <span v-else class="px-4 text-center">Foto formal belum tersedia</span>
          </div>
        </div>

        <div class="grid min-w-0 gap-6 lg:gap-7">
          <h2 class="font-display text-center text-[clamp(2.75rem,6vw,5rem)] font-bold leading-none text-space-indigo lg:text-left" data-scroll-reveal>
            HELLO<span class="text-air-force-blue">.</span>
          </h2>
          <p class="max-w-prose font-body text-base leading-relaxed text-secondary-text sm:text-lg lg:text-xl" data-scroll-reveal>
            {{ profile.aboutParagraphs[0] ?? "" }}
          </p>
          <p class="max-w-prose font-body text-base leading-relaxed text-secondary-text sm:text-lg lg:text-xl" data-scroll-reveal>
            {{ profile.aboutParagraphs[1] ?? "" }}
          </p>
        </div>
      </div>

      <div class="grid gap-12 xl:grid-cols-2 xl:gap-16">
        <section class="grid content-start gap-7" aria-labelledby="education-heading">
          <div class="grid gap-2">
            <p class="font-body text-xs font-bold uppercase tracking-eyebrow text-secondary-text">Riwayat akademik</p>
            <h3 id="education-heading" class="font-display text-3xl font-bold text-space-indigo sm:text-4xl">Pendidikan</h3>
          </div>

          <ul v-if="timeline.education.length" class="grid list-none gap-0 p-0">
            <BaseTimelineItem
              v-for="(entry, index) in timeline.education"
              :key="`education-${entry.title}-${index}`"
              :title="entry.title"
              :organization="entry.organization"
              :period="entry.period"
              :image="entry.image"
              :location="entry.location"
              :employment-type="entry.employmentType"
              :description="entry.description"
            />
          </ul>
          <p v-else class="font-body text-base text-secondary-text">Belum ada riwayat pendidikan.</p>
        </section>

        <section class="grid content-start gap-7" aria-labelledby="experience-heading">
          <div class="grid gap-2">
            <p class="font-body text-xs font-bold uppercase tracking-eyebrow text-secondary-text">Riwayat profesional</p>
            <h3 id="experience-heading" class="font-display text-3xl font-bold text-space-indigo sm:text-4xl">Pengalaman</h3>
          </div>

          <ul v-if="timeline.experience.length" class="grid list-none gap-0 p-0">
            <BaseTimelineItem
              v-for="(entry, index) in timeline.experience"
              :key="`experience-${entry.title}-${index}`"
              :title="entry.title"
              :organization="entry.organization"
              :period="entry.period"
              :image="entry.image"
              :location="entry.location"
              :employment-type="entry.employmentType"
              :description="entry.description"
            />
          </ul>
          <p v-else class="font-body text-base text-secondary-text">Belum ada pengalaman kerja.</p>
        </section>
      </div>
    </div>
  </SectionWrapper>
</template>
