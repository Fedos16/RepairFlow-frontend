<template>
    <div class="dashboard-page">
        <div class="dashboard-header">
            <div class="header-content">
                <h1>RepairFlow - Модуль сметной документации</h1>
                <NButton type="primary" @click="handleLogout"> Выйти </NButton>
            </div>
        </div>

        <div class="dashboard-content">
            <NCard title="Добро пожаловать!" class="welcome-card">
                <NSpace vertical :size="16">
                    <div v-if="user">
                        <p class="welcome-text">
                            Привет, <strong>{{ user.firstName }} {{ user.lastName }}</strong
                            >!
                        </p>
                        <p class="email-text">{{ user.email }}</p>
                    </div>

                    <div v-if="company" class="company-info">
                        <h3>Ваша компания</h3>
                        <p>
                            <strong>{{ company.name }}</strong>
                        </p>
                    </div>

                    <NDivider />

                    <div class="info-section">
                        <h3>Система готова к работе</h3>
                        <p>Здесь будет отображаться основная информация и статистика.</p>
                    </div>
                </NSpace>
            </NCard>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { NCard, NButton, NSpace, NDivider, useMessage } from "naive-ui";
import { useRouter } from "vue-router";
import { useSessionStore } from "@/entities/session";
import { useCompanyStore } from "@/entities/company";

const router = useRouter();
const message = useMessage();
const sessionStore = useSessionStore();
const companyStore = useCompanyStore();

const user = computed(() => sessionStore.user);
const company = computed(() => companyStore.currentCompany);

async function handleLogout() {
    try {
        await sessionStore.logout();
        companyStore.clearCurrentCompany();
        router.push("/login");
    } catch (error: any) {
        message.error("Ошибка при выходе из системы");
    }
}
</script>

<style scoped lang="scss">
.dashboard-page {
    min-height: 100vh;
    background: var(--bg-secondary);
}

.dashboard-header {
    background: white;
    border-bottom: 1px solid #e0e0e0;
    padding: var(--spacing-md) var(--spacing-lg);
    box-shadow: var(--shadow-sm);
}

.header-content {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.dashboard-header h1 {
    font-size: 24px;
    font-weight: 600;
    color: var(--primary-color);
}

.dashboard-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: var(--spacing-xl) var(--spacing-lg);
}

.welcome-card {
    box-shadow: var(--shadow-md);
}

.welcome-text {
    font-size: 18px;
    margin-bottom: var(--spacing-xs);
}

.email-text {
    color: #666;
    font-size: 14px;
}

.company-info {
    h3 {
        font-size: 16px;
        margin-bottom: var(--spacing-xs);
        color: #333;
    }

    p {
        font-size: 18px;
        color: var(--primary-color);
    }
}

.info-section {
    h3 {
        font-size: 16px;
        margin-bottom: var(--spacing-sm);
        color: #333;
    }

    p {
        color: #666;
    }
}
</style>
