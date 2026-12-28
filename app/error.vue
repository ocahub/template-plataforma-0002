<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)
useHead({ title: notFound.value ? 'Página não encontrada' : 'Site indisponível' })
</script>

<template>
  <NuxtLayout>
    <section class="a-w a-sec a-error">
      <h1>{{ notFound ? 'Não encontramos esta página' : 'O site está indisponível no momento' }}</h1>
      <p>{{ notFound ? 'O endereço pode ter mudado.' : 'Tente de novo em alguns instantes.' }}</p>
      <NuxtLink to="/" class="a-btn">Voltar ao início</NuxtLink>
    </section>
  </NuxtLayout>
</template>
