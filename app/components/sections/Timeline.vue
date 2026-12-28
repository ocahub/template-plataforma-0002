<script setup lang="ts">
// Uma linha do tempo com fotos.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="a-w a-sec a-stack a-stack--l">
    <TTitle path="title" :value="p.title" />
    <ol class="a-time"><li v-for="(x, i) in p.items" :key="i"><i aria-hidden="true" /><img v-if="x.image" :src="x.image" alt="" loading="lazy"><RhText tag="h3" :path="`items.${i}.title`" :value="x.title" ph="Título" /><RhText tag="p" :path="`items.${i}.text`" :value="x.text" ph="Texto" ml /></li></ol>
  </section>
</template>
