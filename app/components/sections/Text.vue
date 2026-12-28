<script setup lang="ts">
// Texto corrido.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="a-w a-sec a-narrow a-stack"><TTitle path="title" :value="p.title" /><RhText tag="div" class="a-pre a-mut" path="text" :value="p.text" ph="Texto" ml /></section>
</template>
