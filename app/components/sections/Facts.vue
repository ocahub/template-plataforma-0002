<script setup lang="ts">
// Três destaques em letras grandes.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="a-w a-sec a-facts"><div v-for="(x, i) in p.items" :key="i"><RhText tag="h2" :path="`items.${i}.title`" :value="x.title" ph="Destaque" /><RhText tag="p" class="a-mut" :path="`items.${i}.text`" :value="x.text" ph="Texto" ml /></div></section>
</template>
