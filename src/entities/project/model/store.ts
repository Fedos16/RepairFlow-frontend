import { defineStore } from 'pinia'
import { ref } from 'vue'
import { projectApi } from '../api/projectApi'
import type { Project, CreateProjectDto, UpdateProjectDto } from '@/shared/api/types'

export const useProjectStore = defineStore('project', () => {
  const projects = ref<Project[]>([])
  const currentProject = ref<Project | null>(null)
  const loading = ref(false)

  async function loadProjects() {
    loading.value = true
    try {
      projects.value = await projectApi.getProjects()
    } finally {
      loading.value = false
    }
  }

  async function loadProject(id: string) {
    loading.value = true
    try {
      currentProject.value = await projectApi.getProject(id)
    } finally {
      loading.value = false
    }
  }

  async function createProject(data: CreateProjectDto) {
    const project = await projectApi.createProject(data)
    projects.value.push(project)
    return project
  }

  async function updateProject(id: string, data: UpdateProjectDto) {
    const updated = await projectApi.updateProject(id, data)
    const index = projects.value.findIndex((p) => p.id === id)
    if (index !== -1) {
      projects.value[index] = updated
    }
    if (currentProject.value?.id === id) {
      currentProject.value = updated
    }
    return updated
  }

  async function deleteProject(id: string) {
    await projectApi.deleteProject(id)
    projects.value = projects.value.filter((p) => p.id !== id)
    if (currentProject.value?.id === id) {
      currentProject.value = null
    }
  }

  function clearCurrentProject() {
    currentProject.value = null
  }

  return {
    projects,
    currentProject,
    loading,
    loadProjects,
    loadProject,
    createProject,
    updateProject,
    deleteProject,
    clearCurrentProject
  }
})
