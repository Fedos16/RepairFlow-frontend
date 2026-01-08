<template>
    <div class="register-page">
        <NCard title="Регистрация" class="register-card">
            <Form @submit="onSubmit" :validation-schema="schema">
                <NSpace vertical :size="16">
                    <Field name="email" v-slot="{ field, errors }">
                        <NFormItem label="Email" :feedback="errors[0]" :validation-status="errors[0] ? 'error' : undefined">
                            <NInput v-bind="field" placeholder="user@example.com" size="large" />
                        </NFormItem>
                    </Field>

                    <Field name="password" v-slot="{ field, errors }">
                        <NFormItem label="Пароль" :feedback="errors[0]" :validation-status="errors[0] ? 'error' : undefined">
                            <NInput v-bind="field" type="password" placeholder="Минимум 6 символов" size="large" show-password-on="click" />
                        </NFormItem>
                    </Field>

                    <Field name="firstName" v-slot="{ field, errors }">
                        <NFormItem label="Имя" :feedback="errors[0]" :validation-status="errors[0] ? 'error' : undefined">
                            <NInput v-bind="field" placeholder="Иван" size="large" />
                        </NFormItem>
                    </Field>

                    <Field name="lastName" v-slot="{ field, errors }">
                        <NFormItem label="Фамилия (необязательно)" :feedback="errors[0]" :validation-status="errors[0] ? 'error' : undefined">
                            <NInput v-bind="field" placeholder="Иванов" size="large" />
                        </NFormItem>
                    </Field>

                    <NButton type="primary" attr-type="submit" size="large" block :loading="loading"> Зарегистрироваться </NButton>

                    <div class="login-link">
                        <span>Уже есть аккаунт?</span>
                        <NButton text type="primary" @click="goToLogin"> Войти </NButton>
                    </div>
                </NSpace>
            </Form>
        </NCard>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Form, Field } from "vee-validate";
import { object, string } from "yup";
import { NCard, NFormItem, NInput, NButton, NSpace, useMessage } from "naive-ui";
import { useRouter } from "vue-router";
import { useSessionStore } from "@/entities/session";

const router = useRouter();
const message = useMessage();
const sessionStore = useSessionStore();
const loading = ref(false);

const schema = object({
    email: string().required("Email обязателен").email("Неверный формат email"),
    password: string().required("Пароль обязателен").min(6, "Минимум 6 символов"),
    firstName: string().required("Имя обязательно"),
    lastName: string().optional(),
});

async function onSubmit(values: any) {
    loading.value = true;
    try {
        await sessionStore.register(values);
        router.push("/dashboard");
    } catch (error: any) {
        // Обработка ошибки 409 (пользователь уже существует)
        if (error.message?.includes("409") || error.message?.includes("already exists") || error.message?.includes("уже существует")) {
            message.error("Пользователь с таким email уже существует");
        } else {
            message.error(error.message || "Ошибка при регистрации");
        }
    } finally {
        loading.value = false;
    }
}

function goToLogin() {
    router.push("/login");
}
</script>

<style scoped lang="scss">
.register-page {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: var(--spacing-md);
}

.register-card {
    width: 100%;
    max-width: 480px;
    box-shadow: var(--shadow-lg);
}

.login-link {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: var(--spacing-xs);
    font-size: 14px;
    color: #666;
}
</style>
