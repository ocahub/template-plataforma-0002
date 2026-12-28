<script setup lang="ts">
// O texto em vigor de um contrato da empresa (00066): privacidade, termos. Editado em Contratos.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="a-w a-sec a-narrow a-stack"><TTitle v-if="p.title || editing" tag="h1" path="title" :value="p.title" /><RhDocument :id="p.contract" :show-version="p.version !== 'nao'" class="a-document" /></section>
</template>
