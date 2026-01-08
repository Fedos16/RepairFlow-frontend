<template>
    <div class="login-page">
        <NCard title="Вход в систему" class="login-card">
            <Form @submit="onSubmit" :validation-schema="schema">
                <NSpace vertical :size="16">
                    <Field name="email" v-slot="{ field, errors }">
                        <NFormItem label="Email" :feedback="errors[0]" :validation-status="errors[0] ? 'error' : undefined">
                            <NInput v-bind="field" placeholder="your@email.com" size="large" />
                        </NFormItem>
                    </Field>

                    <Field name="password" v-slot="{ field, errors }">
                        <NFormItem label="Пароль" :feedback="errors[0]" :validation-status="errors[0] ? 'error' : undefined">
                            <NInput v-bind="field" type="password" placeholder="Введите пароль" size="large" show-password-on="click" />
                        </NFormItem>
                    </Field>

                    <NButton type="primary" attr-type="submit" size="large" block :loading="loading"> Войти </NButton>

                    <div class="register-link">
                        <span>Нет аккаунта?</span>
                        <NButton text type="primary" @click="goToRegister"> Зарегистрироваться </NButton>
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
});

async function onSubmit(values: any) {
    loading.value = true;
    try {
        await sessionStore.login(values);
        router.push("/dashboard");
    } catch (error: any) {
        message.error(error.message || "Ошибка при входе");
    } finally {
        loading.value = false;
    }
}

function goToRegister() {
    router.push("/register");
}
</script>

<style scoped lang="scss">
.login-page {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: var(--spacing-md);
}

.login-card {
    width: 100%;
    max-width: 420px;
    box-shadow: var(--shadow-lg);
}

.register-link {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: var(--spacing-xs);
    font-size: 14px;
    color: #666;
}
</style>
