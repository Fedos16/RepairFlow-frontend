<template>
    <div class="projects-page">
        <div class="page-header">
            <h1>Сметы</h1>
            <NButton type="primary" @click="handleCreate">
                Создать смету
            </NButton>
        </div>

        <NCard>
            <NDataTable
                :columns="columns"
                :data="projectStore.projects"
                :loading="projectStore.loading"
                :pagination="pagination"
            />
        </NCard>

        <NModal
            v-model:show="showModal"
            preset="dialog"
            title="Смета"
            style="width: 600px"
        >
            <NForm ref="formRef" :model="formData" :rules="rules">
                <NFormItem label="Название" path="name">
                    <NInput
                        v-model:value="formData.name"
                        placeholder="Введите название"
                        clearable
                    />
                </NFormItem>
                <NFormItem label="Описание (необязательно)" path="description">
                    <NInput
                        v-model:value="formData.description"
                        type="textarea"
                        placeholder="Описание проекта"
                    />
                </NFormItem>

                <NCollapse>
                    <NCollapseItem
                        title="Информация о клиенте и объекте"
                        name="client-object"
                    >
                        <NFormItem label="Клиент" path="clientId">
                            <NSelect
                                v-model:value="formData.clientId"
                                :options="clientOptions"
                                placeholder="Выберите клиента"
                                clearable
                            />
                        </NFormItem>
                        <NFormItem label="Объект" path="objectId">
                            <NSelect
                                v-model:value="formData.objectId"
                                :options="objectOptions"
                                placeholder="Выберите объект"
                                clearable
                            />
                        </NFormItem>
                    </NCollapseItem>
                </NCollapse>

                <NFormItem v-if="editingId" label="Статус" path="status">
                    <NSelect
                        v-model:value="formData.status"
                        :options="statusOptions"
                        placeholder="Выберите статус"
                    />
                </NFormItem>
            </NForm>
            <template #action>
                <NSpace>
                    <NButton @click="showModal = false">Отмена</NButton>
                    <NButton type="primary" @click="handleSubmit"
                        >Сохранить</NButton
                    >
                </NSpace>
            </template>
        </NModal>
    </div>
</template>

<script setup lang="ts">
import { ref, h, onMounted, computed } from "vue";
import {
    NCard,
    NButton,
    NDataTable,
    NModal,
    NForm,
    NFormItem,
    NInput,
    NSelect,
    NSpace,
    NTag,
    NCollapse,
    NCollapseItem,
    useMessage,
    useDialog,
    type DataTableColumns,
} from "naive-ui";
import { useProjectStore } from "@/entities/project";
import { useClientStore } from "@/entities/client";
import { useWorkObjectStore } from "@/entities/work-object";
import type {
    Project,
    CreateProjectDto,
    ProjectStatus,
} from "@/shared/api/types";

const message = useMessage();
const dialog = useDialog();
const projectStore = useProjectStore();
const clientStore = useClientStore();
const workObjectStore = useWorkObjectStore();

const showModal = ref(false);
const formRef = ref();
const editingId = ref<string | null>(null);
const formData = ref<CreateProjectDto & { status?: ProjectStatus }>({
    name: "",
    description: "",
    address: "",
    clientId: undefined,
    objectId: undefined,
    status: undefined,
});

const rules = {
    name: {
        required: true,
        message: "Введите название",
        trigger: "blur",
    },
};

const pagination = {
    pageSize: 10,
};

const statusOptions = [
    { label: "Черновик", value: "DRAFT" },
    { label: "В работе", value: "IN_PROGRESS" },
    { label: "Завершен", value: "COMPLETED" },
    { label: "Отменен", value: "CANCELLED" },
];

const statusLabels: Record<ProjectStatus, string> = {
    DRAFT: "Черновик",
    IN_PROGRESS: "В работе",
    COMPLETED: "Завершен",
    CANCELLED: "Отменен",
};

const statusTypes: Record<
    ProjectStatus,
    "default" | "info" | "success" | "error"
> = {
    DRAFT: "default",
    IN_PROGRESS: "info",
    COMPLETED: "success",
    CANCELLED: "error",
};

const clientOptions = computed(() => {
    return clientStore.clients.map((client) => ({
        label: `${client.lastName || ""} ${client.firstName} ${
            client.middleName || ""
        }`.trim(),
        value: client.id,
    }));
});

const objectOptions = computed(() => {
    return workObjectStore.workObjects.map((obj) => ({
        label: obj.name,
        value: obj.id,
    }));
});

const columns: DataTableColumns<Project> = [
    {
        title: "Название",
        key: "name",
    },
    {
        title: "Клиент",
        key: "client",
        render: (row) => {
            if (!row.client) return "-";
            const parts = [
                row.client.lastName,
                row.client.firstName,
                row.client.middleName,
            ].filter(Boolean);
            return parts.join(" ");
        },
    },
    {
        title: "Объект",
        key: "object",
        render: (row) => row.object?.name || "-",
    },
    {
        title: "Статус",
        key: "status",
        render: (row) => {
            return h(
                NTag,
                { type: statusTypes[row.status] },
                { default: () => statusLabels[row.status] }
            );
        },
    },
    {
        title: "Действия",
        key: "actions",
        render: (row) => {
            return h(NSpace, null, {
                default: () => [
                    h(
                        NButton,
                        {
                            size: "small",
                            onClick: () => handleEdit(row),
                        },
                        { default: () => "Редактировать" }
                    ),
                    h(
                        NButton,
                        {
                            size: "small",
                            type: "error",
                            onClick: () => handleDelete(row.id),
                        },
                        { default: () => "Удалить" }
                    ),
                ],
            });
        },
    },
];

function getCurrentDate() {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year = today.getFullYear();
    return `${day}.${month}.${year}`;
}

function handleCreate() {
    editingId.value = null;
    formData.value = {
        name: `Смета от ${getCurrentDate()}`,
        description: "",
        address: "",
        clientId: undefined,
        objectId: undefined,
        status: undefined,
    };
    showModal.value = true;
}

function handleEdit(project: Project) {
    editingId.value = project.id;
    formData.value = {
        name: project.name,
        description: project.description,
        address: project.address,
        clientId: project.clientId,
        objectId: project.objectId,
        status: project.status,
    };
    showModal.value = true;
}

async function handleSubmit() {
    try {
        await formRef.value?.validate();

        if (editingId.value) {
            await projectStore.updateProject(editingId.value, formData.value);
            message.success("Смета обновлена");
        } else {
            await projectStore.createProject(formData.value);
            message.success("Смета создана");
        }

        showModal.value = false;
    } catch (error: any) {
        message.error(error.message || "Ошибка при сохранении");
    }
}

function handleDelete(id: string) {
    dialog.warning({
        title: "Удаление сметы",
        content: "Вы уверены, что хотите удалить эту смету?",
        positiveText: "Удалить",
        negativeText: "Отмена",
        onPositiveClick: async () => {
            try {
                await projectStore.deleteProject(id);
                message.success("Смета удалена");
            } catch (error: any) {
                message.error(error.message || "Ошибка при удалении");
            }
        },
    });
}

onMounted(() => {
    projectStore.loadProjects();
    clientStore.loadClients();
    workObjectStore.loadWorkObjects();
});
</script>

<style scoped lang="scss">
.projects-page {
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
