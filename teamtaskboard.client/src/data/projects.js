import { ref, watch } from 'vue'

function loadSavedProjects() {
  const savedProjects = localStorage.getItem('team-task-board-projects')
  if (!savedProjects) return []

  try {
    const parsedProjects = JSON.parse(savedProjects)
    return Array.isArray(parsedProjects) ? parsedProjects : []
  } catch {
    return []
  }
}

export const projects = ref(loadSavedProjects())

watch(
  projects,
  currentProjects => {
    localStorage.setItem('team-task-board-projects', JSON.stringify(currentProjects))
  },
  { deep: true }
)
