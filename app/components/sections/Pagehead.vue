<script setup lang="ts">
// Topo das páginas internas, com foto opcional.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section class="a-w a-ph" :class="{ 'a-ph--pic': p.image }">
    <div class="a-stack"><TTitle tag="h1" path="title" :value="p.title" /><RhText tag="p" class="a-lead" path="text" :value="p.text" ph="Texto" ml /></div>
    <img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" fetchpriority="high">
  </section>
</template>
