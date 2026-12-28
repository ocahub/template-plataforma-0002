<script setup lang="ts">
/**
 * Um artigo (post do Gestor de mídias › Blog): assunto, tempo de leitura, capa, o texto do
 * editor visual (HTML já limpo no media-service), os assuntos e outros artigos. Estática:
 * gerada no build com o post no ar.
 */
const route = useRoute()
const seo = useRhSeo()
const url = useRequestURL()
const { page } = useRhSite()
const slug = computed(() => String(route.params.slug ?? ''))
const { data: post, error } = await useRhBlogPost(slug)
if (error.value || !post.value) throw createError({ statusCode: error.value?.statusCode ?? 404, message: 'Artigo não encontrado', fatal: true })
const p = computed(() => post.value!)
const topics = computed(() => templateList(page('/artigos')?.sections.find(s => s.type === 'articles')?.props.topics))
const topic = computed(() => templateTopic(p.value.tags, topics.value))
// Do mesmo assunto primeiro.
const { data: list } = await useRhBlogPosts()
const others = computed(() => (list.value?.items ?? []).filter(x => x.slug !== p.value.slug)
  .sort((a, b) => Number(templateTopic(b.tags, topics.value) === topic.value) - Number(templateTopic(a.tags, topics.value) === topic.value)).slice(0, 3))
const minutes = computed(() => Math.max(1, Math.round(p.value.contentHtml.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200)))
const description = computed(() => p.value.seoDescription || p.value.excerpt || '')
const image = computed(() => p.value.cover?.landscape?.full?.url ?? seo.image.value)

useSeoMeta({
  title: () => p.value.seoTitle || p.value.title,
  description: () => description.value,
  ogType: 'article',
  ogTitle: () => p.value.seoTitle || p.value.title,
  ogDescription: () => description.value,
  ogImage: () => image.value,
  articlePublishedTime: () => p.value.publishedAt ?? undefined
})
useHead({
  script: computed(() => [{
    type: 'application/ld+json',
    key: 'a-article',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      'headline': p.value.title,
      'url': url.href.split('?')[0],
      ...(description.value ? { description: description.value } : {}),
      ...(image.value ? { image: [image.value] } : {}),
      ...(p.value.publishedAt ? { datePublished: p.value.publishedAt } : {}),
      'keywords': p.value.tags.join(', ')
    }).replace(/</g, '\\u003c')
  }])
})
</script>

<template>
  <article>
    <header class="a-w a-post__head a-stack">
      <NuxtLink to="/artigos" class="a-link">Voltar para os artigos</NuxtLink>
      <h1>{{ p.title }}</h1>
      <p v-if="p.excerpt" class="a-lead">{{ p.excerpt }}</p>
      <p class="a-small a-mut"><template v-if="topic"><NuxtLink :to="{ path: '/artigos', query: { assunto: topic } }">{{ topic }}</NuxtLink>, </template><time :datetime="p.publishedAt ?? undefined">{{ rhBlogDate(p.publishedAt) }}</time>, {{ minutes }} min de leitura</p>
    </header>
    <div v-if="p.cover?.landscape" class="a-w a-post__cover"><RhImage :image="p.cover.landscape" format="LANDSCAPE" eager sizes="(min-width: 1280px) 1200px, 100vw" /></div>
    <!-- eslint-disable-next-line vue/no-v-html -- HTML limpo no media-service (lista fechada de marcações) -->
    <div class="a-w a-post__body rh-prose" v-html="p.contentHtml" />
    <p v-if="p.instagramUrl" class="a-w a-post__body"><a :href="p.instagramUrl" target="_blank" rel="noopener">Ver no Instagram</a></p>
    <section v-if="others.length" class="a-sand"><div class="a-w a-sec a-stack a-stack--l"><h2>Leia também</h2><div class="a-grid"><ArticleCard v-for="x in others" :key="x.slug" :post="x" :topics="topics" /></div></div></section>
  </article>
</template>
