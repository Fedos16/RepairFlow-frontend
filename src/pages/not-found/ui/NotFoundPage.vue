<template>
  <div class="not-found-page">
    <NResult status="404" title="404 Страница не найдена" description="Запрашиваемая страница не существует">
      <template #footer>
        <NButton type="primary" @click="goHome">
          Вернуться на главную
        </NButton>
      </template>
    </NResult>
  </div>
</template>

<script setup lang="ts">
import { NResult, NButton } from 'naive-ui'
import { useRouter } from 'vue-router'

const router = useRouter()

function goHome() {
  router.push('/login')
}
</script>

<style scoped lang="scss">
.not-found-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: var(--bg-secondary);
}
</style>
