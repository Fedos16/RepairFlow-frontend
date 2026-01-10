import { defineStore } from 'pinia'
import { ref } from 'vue'
import { clientApi } from '../api/clientApi'
import type { Client, CreateClientDto, UpdateClientDto } from '@/shared/api/types'

export const useClientStore = defineStore('client', () => {
  const clients = ref<Client[]>([])
  const currentClient = ref<Client | null>(null)
  const loading = ref(false)

  async function loadClients() {
    loading.value = true
    try {
      clients.value = await clientApi.getClients()
    } finally {
      loading.value = false
    }
  }

  async function loadClient(id: string) {
    loading.value = true
    try {
      currentClient.value = await clientApi.getClient(id)
    } finally {
      loading.value = false
    }
  }

  async function createClient(data: CreateClientDto) {
    const client = await clientApi.createClient(data)
    clients.value.push(client)
    return client
  }

  async function updateClient(id: string, data: UpdateClientDto) {
    const updated = await clientApi.updateClient(id, data)
    const index = clients.value.findIndex((c) => c.id === id)
    if (index !== -1) {
      clients.value[index] = updated
    }
    if (currentClient.value?.id === id) {
      currentClient.value = updated
    }
    return updated
  }

  async function deleteClient(id: string) {
    await clientApi.deleteClient(id)
    clients.value = clients.value.filter((c) => c.id !== id)
    if (currentClient.value?.id === id) {
      currentClient.value = null
    }
  }

  function clearCurrentClient() {
    currentClient.value = null
  }

  return {
    clients,
    currentClient,
    loading,
    loadClients,
    loadClient,
    createClient,
    updateClient,
    deleteClient,
    clearCurrentClient
  }
})
