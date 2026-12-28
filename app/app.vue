<script setup lang="ts">
// Título, ícone da aba, cor do navegador e imagem de compartilhamento: do cabeçalho do site.
// A imagem fixa do painel (Loja › SEO) tem prioridade; o post do blog usa a capa dele.
const store = useRhStore()
const { content, global } = useRhSite()
const seo = useRhSeo()
const header = computed(() => global('header')?.props ?? {})
const siteUrl = String((useRuntimeConfig().public.rhfactor as { siteUrl?: string }).siteUrl ?? '') || useRequestURL().origin
const share = computed(() => (!seo.image.value && header.value.shareImage ? new URL(header.value.shareImage, siteUrl).href : undefined))
useHead({
  titleTemplate: title => (title && !title.includes(store.value?.name ?? '\n') ? `${title} | ${store.value?.name ?? ''}` : title || store.value?.name || 'Site'),
  link: [{ rel: 'icon', href: computed(() => header.value.icon || store.value?.logoUrl || '/favicon.ico') }],
  meta: [
    { name: 'theme-color', content: computed(() => templatePalette(content.value?.theme).dark) },
    { property: 'og:image', content: share },
    { name: 'twitter:card', content: computed(() => (share.value ? 'summary_large_image' : undefined)) }
  ]
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
