<script setup lang="ts">
// Os artigos (Gestor de mídias › Blog): o mais novo em destaque e os outros, com filtro por assunto.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const route = useRoute()
const { data } = await useRhBlogPosts()
const posts = computed(() => data.value?.items ?? [])
const topics = computed(() => templateList(p.value.topics))
const topic = ref('')
onMounted(() => { if (!editing.value && typeof route.query.assunto === 'string') topic.value = route.query.assunto })
const featured = computed(() => posts.value[0] ?? null)
const chips = computed(() => topics.value.filter(t => posts.value.some(x => x.tags.some(g => templateSameTopic(g, t)))))
const shown = computed(() => (topic.value ? posts.value.filter(x => x.tags.some(t => templateSameTopic(t, topic.value))) : posts.value.slice(1)))
</script>

<template>
  <div>
    <section v-if="featured" class="a-w">
      <NuxtLink :to="`/artigos/${featured.slug}`" class="a-feat">
        <RhImage v-if="featured.cover?.landscape" :image="featured.cover.landscape" format="LANDSCAPE" eager sizes="(min-width: 1000px) 720px, 100vw" />
        <span class="a-stack"><span class="a-topic">{{ templateTopic(featured.tags, topics) }}</span><h2>{{ featured.title }}</h2><span v-if="featured.excerpt" class="a-mut">{{ featured.excerpt }}</span><span class="a-btn">Ler artigo</span></span>
      </NuxtLink>
    </section>
    <section class="a-w a-sec a-stack a-stack--l">
      <RhText v-if="posts.length > 1" tag="h2" path="title" :value="p.title" ph="Mais artigos" />
      <div v-if="chips.length > 1" class="a-chips" role="group" aria-label="Filtrar por assunto">
        <button type="button" class="a-chip" :aria-pressed="!topic" @click="topic = ''">Todos</button>
        <button v-for="t in chips" :key="t" type="button" class="a-chip" :aria-pressed="templateSameTopic(t, topic)" @click="topic = t">{{ t }}</button>
      </div>
      <div v-if="shown.length" class="a-grid"><ArticleCard v-for="x in shown" :key="x.slug" :post="x" :topics="topics" excerpt /></div>
      <p v-else-if="!posts.length || topic" class="a-mut" role="status">{{ topic ? 'Nenhum artigo com esse assunto.' : editing ? 'Os posts de Gestor de mídias › Blog aparecem aqui.' : 'Em breve, os primeiros artigos.' }}</p>
    </section>
  </div>
</template>
