<script setup lang="ts">
import { useSkills } from "@/features/skills/composables/useSkills";
import BaseButton from "@/components/BaseButton.vue";
import BaseSkeleton from "@/components/BaseSkeleton.vue";
import SkillGroup from "@/features/skills/components/SkillGroup.vue";
import SectionWrapper from "@/layout/SectionWrapper.vue";

const { skillGroups, isLoading, hasError, refreshSkills } = useSkills();
</script>

<template>
  <SectionWrapper id="skills" background="parchment" label="Skills">
    <div class="grid min-h-[55svh] content-center gap-12 sm:min-h-0" data-scroll-reveal>
      <div v-if="isLoading" role="status" aria-label="Memuat keahlian" class="grid gap-12 md:grid-cols-2">
        <div v-for="group in 2" :key="group" class="grid justify-items-center gap-6">
          <BaseSkeleton class="h-10 w-48" />
          <div class="flex flex-wrap justify-center gap-4">
            <BaseSkeleton v-for="badge in 4" :key="badge" class="h-12 w-28 rounded-pill" />
          </div>
        </div>
      </div>
      <div v-else-if="hasError" role="alert" class="grid justify-items-start gap-4">
        <p class="font-body text-base text-secondary-text">Keahlian belum dapat dimuat. Coba lagi sebentar lagi.</p>
        <BaseButton variant="secondary" @click="refreshSkills">Coba muat ulang keahlian</BaseButton>
      </div>
      <SkillGroup v-else v-for="group in skillGroups" :key="group.name" :group="group" />
    </div>
  </SectionWrapper>
</template>
