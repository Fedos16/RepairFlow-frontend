<template>
    <div class="work-objects-page">
        <div class="page-header">
            <h1>Объекты работ</h1>
            <NButton type="primary" @click="handleCreate">
                Добавить объект
            </NButton>
        </div>

        <NCard>
            <NDataTable
                :columns="columns"
                :data="workObjectStore.workObjects"
                :loading="workObjectStore.loading"
                :pagination="pagination"
            />
        </NCard>

        <NModal v-model:show="showModal" preset="dialog" title="Объект работ">
            <NForm ref="formRef" :model="formData" :rules="rules">
                <NFormItem label="Название" path="name">
                    <NInput v-model:value="formData.name" placeholder="Введите название" />
                </NFormItem>
                <NFormItem label="Адрес" path="address">
                    <NInput v-model:value="formData.address" placeholder="Введите адрес" />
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
import { useWorkObjectStore } from '@/entities/work-object'
import type { WorkObject, CreateWorkObjectDto } from '@/shared/api/types'

const message = useMessage()
const dialog = useDialog()
const workObjectStore = useWorkObjectStore()

const showModal = ref(false)
const formRef = ref()
const editingId = ref<string | null>(null)
const formData = ref<CreateWorkObjectDto>({
    name: '',
    address: ''
})

const rules = {
    name: {
        required: true,
        message: 'Введите название',
        trigger: 'blur'
    },
    address: {
        required: true,
        message: 'Введите адрес',
        trigger: 'blur'
    }
}

const pagination = {
    pageSize: 10
}

const columns: DataTableColumns<WorkObject> = [
    {
        title: 'Название',
        key: 'name'
    },
    {
        title: 'Адрес',
        key: 'address'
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
        name: '',
        address: ''
    }
    showModal.value = true
}

function handleEdit(workObject: WorkObject) {
    editingId.value = workObject.id
    formData.value = {
        name: workObject.name,
        address: workObject.address
    }
    showModal.value = true
}

async function handleSubmit() {
    try {
        await formRef.value?.validate()
        
        if (editingId.value) {
            await workObjectStore.updateWorkObject(editingId.value, formData.value)
            message.success('Объект обновлен')
        } else {
            await workObjectStore.createWorkObject(formData.value)
            message.success('Объект создан')
        }
        
        showModal.value = false
    } catch (error: any) {
        message.error(error.message || 'Ошибка при сохранении')
    }
}

function handleDelete(id: string) {
    dialog.warning({
        title: 'Удаление объекта',
        content: 'Вы уверены, что хотите удалить этот объект?',
        positiveText: 'Удалить',
        negativeText: 'Отмена',
        onPositiveClick: async () => {
            try {
                await workObjectStore.deleteWorkObject(id)
                message.success('Объект удален')
            } catch (error: any) {
                message.error(error.message || 'Ошибка при удалении')
            }
        }
    })
}

onMounted(() => {
    workObjectStore.loadWorkObjects()
})
</script>

<style scoped lang="scss">
.work-objects-page {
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
