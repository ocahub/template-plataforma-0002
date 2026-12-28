<script setup lang="ts">
// Foto e texto lado a lado (sem foto, o título de um lado e o texto do outro).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" :class="{ 'a-sand': p.tone === 'areia' }">
    <div class="a-w a-sec a-split" :class="{ 'a-split--pic': p.image, 'a-split--right': p.side === 'direita' }">
      <img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" loading="lazy">
      <TTitle v-if="!p.image" path="title" :value="p.title" />
      <div class="a-stack">
        <TTitle v-if="p.image" path="title" :value="p.title" />
        <RhText tag="p" class="a-lead a-pre" path="text" :value="p.text" ph="Texto" ml />
        <RhText v-if="p.text2" tag="p" class="a-pre a-mut" path="text2" :value="p.text2" ph="Segundo texto" ml />
        <TButton v-if="p.button" :link="p.link" class="a-btn" :class="p.image ? 'a-btn--dark' : 'a-btn--line'" source="foto-e-texto">{{ company.text(p.button) }}</TButton>
      </div>
    </div>
  </section>
</template>
