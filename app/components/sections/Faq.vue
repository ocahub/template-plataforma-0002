<script setup lang="ts">
// Perguntas que abrem e fecham.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="a-w a-sec a-steps">
    <div class="a-stack"><TTitle path="title" :value="p.title" /><RhText v-if="p.text || editing" tag="p" class="a-lead" path="text" :value="p.text" ph="Texto (opcional)" ml /></div>
    <div class="a-faq"><details v-for="(f, i) in p.items" :key="i" :open="editing || i === 0"><RhText tag="summary" :path="`items.${i}.q`" :value="f.q" ph="Pergunta" /><RhText tag="p" class="a-pre" :path="`items.${i}.a`" :value="f.a" ph="Resposta" ml /></details></div>
  </section>
</template>
