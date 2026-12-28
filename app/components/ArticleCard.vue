<script setup lang="ts">
// Cartão de um artigo: capa, assunto, título e, se pedido, o resumo.
const props = withDefaults(defineProps<{ post: { slug: string, title: string, excerpt: string | null, tags: string[], cover: any }, topics?: string[], excerpt?: boolean }>(), { topics: () => [], excerpt: false })
const topic = computed(() => templateTopic(props.post.tags, props.topics))
</script>

<template>
  <NuxtLink :to="`/artigos/${post.slug}`" class="a-art">
    <RhImage v-if="post.cover?.landscape" :image="post.cover.landscape" format="LANDSCAPE" sizes="(min-width: 1000px) 400px, 100vw" />
    <span v-if="topic" class="a-topic">{{ topic }}</span>
    <h3>{{ post.title }}</h3>
    <p v-if="excerpt && post.excerpt">{{ post.excerpt }}</p>
  </NuxtLink>
</template>
