import { onMounted, ref } from "vue";
import { getSkills } from "@/features/skills/services/skillService";
import type { SkillGroup } from "@/features/skills/types/skill.types";

export function useSkills() {
  const skillGroups = ref<SkillGroup[]>([]);
  const isLoading = ref(true);
  const hasError = ref(false);

  async function refreshSkills() {
    isLoading.value = true;
    hasError.value = false;
    try {
      skillGroups.value = await getSkills(true);
    } catch (error) {
      console.error("Error loading skills:", error);
      hasError.value = true;
    } finally {
      isLoading.value = false;
    }
  }

  onMounted(() => void refreshSkills());
 
  return { skillGroups, isLoading, hasError, refreshSkills };
}
