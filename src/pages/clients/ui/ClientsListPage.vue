<template>
    <div class="clients-page">
        <div class="page-header">
            <h1>Клиенты</h1>
            <NButton type="primary" @click="handleCreate">
                Добавить клиента
            </NButton>
        </div>

        <NCard>
            <NDataTable
                :columns="columns"
                :data="clientStore.clients"
                :loading="clientStore.loading"
                :pagination="pagination"
            />
        </NCard>

        <NModal v-model:show="showModal" preset="dialog" title="Клиент">
            <NForm ref="formRef" :model="formData" :rules="rules">
                <NFormItem label="Имя" path="firstName">
                    <NInput v-model:value="formData.firstName" placeholder="Введите имя" />
                </NFormItem>
                <NFormItem label="Фамилия" path="lastName">
                    <NInput v-model:value="formData.lastName" placeholder="Введите фамилию" />
                </NFormItem>
                <NFormItem label="Отчество" path="middleName">
                    <NInput v-model:value="formData.middleName" placeholder="Введите отчество" />
                </NFormItem>
                <NFormItem label="Телефон" path="phone">
                    <NInput v-model:value="formData.phone" placeholder="+79001234567" />
                </NFormItem>
                <NFormItem label="Email" path="email">
                    <NInput v-model:value="formData.email" placeholder="email@example.com" />
                </NFormItem>
                <NFormItem label="Описание" path="description">
                    <NInput
                        v-model:value="formData.description"
                        type="textarea"
                        placeholder="Заметки о клиенте"
                    />
                </NFormItem>
            </NForm>
            <template #action>
                <NSpace>
                    <NButton @click="showModal = false">Отмена</NButton>
                    <NButton type="primary" @click="handleSubmit">Сохранить</NButton>
                </NSpace>
            </template>
        </NModal>
    </div>
</template>

<script setup lang="ts">
import { ref, h, onMounted } from 'vue'
import {
    NCard,
    NButton,
    NDataTable,
    NModal,
    NForm,
    NFormItem,
    NInput,
    NSpace,
    useMessage,
    useDialog,
    type DataTableColumns
} from 'naive-ui'
import { useClientStore } from '@/entities/client'
import type { Client, CreateClientDto } from '@/shared/api/types'

const message = useMessage()
const dialog = useDialog()
const clientStore = useClientStore()

const showModal = ref(false)
const formRef = ref()
const editingId = ref<string | null>(null)
const formData = ref<CreateClientDto>({
    firstName: '',
    lastName: '',
    middleName: '',
    phone: '',
    email: '',
    description: ''
})

const rules = {
    firstName: {
        required: true,
        message: 'Введите имя',
        trigger: 'blur'
    },
    phone: {
        required: true,
        message: 'Введите телефон',
        trigger: 'blur'
    },
    email: {
        type: 'email',
        message: 'Некорректный email',
        trigger: 'blur'
    }
}

const pagination = {
    pageSize: 10
}

const columns: DataTableColumns<Client> = [
    {
        title: 'ФИО',
        key: 'fullName',
        render: (row) => {
            const parts = [row.lastName, row.firstName, row.middleName].filter(Boolean)
            return parts.join(' ')
        }
    },
    {
        title: 'Телефон',
        key: 'phone'
    },
    {
        title: 'Email',
        key: 'email'
    },
    {
        title: 'Действия',
        key: 'actions',
        render: (row) => {
            return h(NSpace, null, {
                default: () => [
                    h(
                        NButton,
                        {
                            size: 'small',
                            onClick: () => handleEdit(row)
                        },
                        { default: () => 'Редактировать' }
                    ),
                    h(
                        NButton,
                        {
                            size: 'small',
                            type: 'error',
                            onClick: () => handleDelete(row.id)
                        },
                        { default: () => 'Удалить' }
                    )
                ]
            })
        }
    }
]

function handleCreate() {
    editingId.value = null
    formData.value = {
        firstName: '',
        lastName: '',
        middleName: '',
        phone: '',
        email: '',
        description: ''
    }
    showModal.value = true
}

function handleEdit(client: Client) {
    editingId.value = client.id
    formData.value = {
        firstName: client.firstName,
        lastName: client.lastName,
        middleName: client.middleName,
        phone: client.phone,
        email: client.email,
        description: client.description
    }
    showModal.value = true
}

async function handleSubmit() {
    try {
        await formRef.value?.validate()
        
        if (editingId.value) {
            await clientStore.updateClient(editingId.value, formData.value)
            message.success('Клиент обновлен')
        } else {
            await clientStore.createClient(formData.value)
            message.success('Клиент создан')
        }
        
        showModal.value = false
    } catch (error: any) {
        message.error(error.message || 'Ошибка при сохранении')
    }
}

function handleDelete(id: string) {
    dialog.warning({
        title: 'Удаление клиента',
        content: 'Вы уверены, что хотите удалить этого клиента?',
        positiveText: 'Удалить',
        negativeText: 'Отмена',
        onPositiveClick: async () => {
            try {
                await clientStore.deleteClient(id)
                message.success('Клиент удален')
            } catch (error: any) {
                message.error(error.message || 'Ошибка при удалении')
            }
        }
    })
}

onMounted(() => {
    clientStore.loadClients()
})
</script>

<style scoped lang="scss">
.clients-page {
    padding: var(--spacing-lg);
}

.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--spacing-lg);
}

.page-header h1 {
    font-size: 24px;
    font-weight: 600;
}
</style>
