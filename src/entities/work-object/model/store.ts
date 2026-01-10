import { defineStore } from 'pinia'
import { ref } from 'vue'
import { workObjectApi } from '../api/workObjectApi'
import type { WorkObject, CreateWorkObjectDto, UpdateWorkObjectDto } from '@/shared/api/types'

export const useWorkObjectStore = defineStore('workObject', () => {
  const workObjects = ref<WorkObject[]>([])
  const currentWorkObject = ref<WorkObject | null>(null)
  const loading = ref(false)

  async function loadWorkObjects() {
    loading.value = true
    try {
      workObjects.value = await workObjectApi.getWorkObjects()
    } finally {
      loading.value = false
    }
  }

  async function loadWorkObject(id: string) {
    loading.value = true
    try {
      currentWorkObject.value = await workObjectApi.getWorkObject(id)
    } finally {
      loading.value = false
    }
  }

  async function createWorkObject(data: CreateWorkObjectDto) {
    const workObject = await workObjectApi.createWorkObject(data)
    workObjects.value.push(workObject)
    return workObject
  }

  async function updateWorkObject(id: string, data: UpdateWorkObjectDto) {
    const updated = await workObjectApi.updateWorkObject(id, data)
    const index = workObjects.value.findIndex((wo) => wo.id === id)
    if (index !== -1) {
      workObjects.value[index] = updated
    }
    if (currentWorkObject.value?.id === id) {
      currentWorkObject.value = updated
    }
    return updated
  }

  async function deleteWorkObject(id: string) {
    await workObjectApi.deleteWorkObject(id)
    workObjects.value = workObjects.value.filter((wo) => wo.id !== id)
    if (currentWorkObject.value?.id === id) {
      currentWorkObject.value = null
    }
  }

  function clearCurrentWorkObject() {
    currentWorkObject.value = null
  }

  return {
    workObjects,
    currentWorkObject,
    loading,
    loadWorkObjects,
    loadWorkObject,
    createWorkObject,
    updateWorkObject,
    deleteWorkObject,
    clearCurrentWorkObject
  }
})
