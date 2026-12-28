<script setup lang="ts">
// Marca, menu e botão. "Artigos" só aparece quando há post no ar.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const blog = useRhBlogInfo()
const route = useRoute()
const open = ref(false)
watch(() => route.fullPath, () => { open.value = false })
const menu = computed(() => ((p.value.menu ?? []) as { label: string, link: string }[]).filter(m => m.link !== '/artigos' || blog.enabled || editing.value))
const on = (link: string) => route.path === link || (link !== '/' && route.path.startsWith(`${link}/`))
</script>

<template>
  <header class="a-w a-nav" @keydown.esc="open = false">
    <NuxtLink to="/" class="a-nav__brand" aria-label="Início"><BrandMark /></NuxtLink>
    <nav id="menu" class="a-menu" :class="{ 'a-menu--open': open }" aria-label="Principal">
      <TButton v-for="(m, i) in menu" :key="i" :link="m.link" :class="{ on: on(m.link) }" :aria-current="on(m.link) ? 'page' : undefined" source="menu">{{ company.text(m.label) }}</TButton>
      <TButton v-if="p.button" :link="p.link" class="a-btn" source="menu">{{ company.text(p.button) }}</TButton>
    </nav>
    <button type="button" class="a-burger" aria-controls="menu" :aria-expanded="open" @click="open = !open">{{ open ? 'Fechar' : 'Menu' }}</button>
  </header>
</template>
