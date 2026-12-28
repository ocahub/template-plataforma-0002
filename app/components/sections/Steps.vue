<script setup lang="ts">
// Etapas numeradas, com o título ao lado.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="a-w a-sec a-steps">
    <div class="a-stack"><TTitle path="title" :value="p.title" /><RhText tag="p" class="a-lead" path="text" :value="p.text" ph="Texto" ml /></div>
    <ol><li v-for="(x, i) in p.items" :key="i"><span aria-hidden="true">{{ Number(i) + 1 }}</span><div><RhText tag="h3" :path="`items.${i}.title`" :value="x.title" ph="Título" /><RhText tag="p" :path="`items.${i}.text`" :value="x.text" ph="Texto" ml /></div></li></ol>
  </section>
</template>
