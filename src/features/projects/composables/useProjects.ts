import { onMounted, ref } from "vue";
import { getProjects } from "@/features/projects/services/projectService";
import type { Project } from "@/features/projects/types/project.types";

export function useProjects() {
  const projects = ref<Project[]>([]);
  const isLoading = ref(true);
  const hasError = ref(false);

  async function refreshProjects() {
    isLoading.value = true;
    hasError.value = false;
    try {
      projects.value = await getProjects();
    } catch (error) {
      console.error("Error loading projects:", error);
      hasError.value = true;
    } finally {
      isLoading.value = false;
    }
  }

  onMounted(() => void refreshProjects());

  return { projects, isLoading, hasError, refreshProjects };
}
