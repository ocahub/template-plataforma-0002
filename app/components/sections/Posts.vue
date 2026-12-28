<script setup lang="ts">
// Os três artigos mais novos; sem post no ar, a seção não aparece.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const { editing } = useRhSite()
const blog = useRhBlogInfo()
// Site sem blog: nem consulta.
const data = blog.enabled ? (await useRhBlogPosts()).data : null
const posts = computed(() => (data?.value?.items ?? []).slice(0, 3))
const topics = computed(() => templateList(p.value.topics))
</script>

<template>
  <section v-if="posts.length || editing" class="a-sand">
    <div class="a-w a-sec a-stack a-stack--l">
      <div class="a-split-head"><TTitle path="title" :value="p.title" /><NuxtLink to="/artigos" class="a-link">{{ company.text(p.more) || 'Ver todos os artigos' }}</NuxtLink></div>
      <p v-if="!posts.length" class="a-mut">Os posts de Gestor de mídias › Blog aparecem aqui.</p>
      <div class="a-grid"><ArticleCard v-for="x in posts" :key="x.slug" :post="x" :topics="topics" /></div>
    </div>
  </section>
</template>
