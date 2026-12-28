<script setup lang="ts">
// O sistema por dentro: um botão por área e a tela ilustrativa de cada uma.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const cur = ref(0)
const items = computed(() => (p.value.items ?? []) as Record<string, string>[])
</script>

<template>
  <section :id="p.anchor || undefined" class="a-w a-tour">
    <div class="a-chips" role="group" aria-label="Áreas"><button v-for="(x, i) in items" :key="i" type="button" class="a-chip" :aria-pressed="i === cur" @click="cur = i">{{ company.text(x.label) }}</button></div>
    <div v-for="(x, i) in items" v-show="i === cur" :key="i" class="a-tour__p">
      <div class="a-stack"><RhText tag="h2" :path="`items.${i}.title`" :value="x.title" ph="Título" /><RhText tag="p" class="a-lead" :path="`items.${i}.text`" :value="x.text" ph="Texto" ml /></div>
      <AppScreen :kind="x.screen" :title="x.label" :note="x.note" :rows="x.rows" />
    </div>
    <RhText v-if="p.note" tag="p" class="a-small a-mut" path="note" :value="p.note" ph="Aviso" />
  </section>
</template>
