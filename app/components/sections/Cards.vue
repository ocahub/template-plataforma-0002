<script setup lang="ts">
// Cartões com foto: recursos (foto deitada, com texto) ou origens da equipe (foto quadrada).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" :class="{ 'a-sand': p.tone !== 'branco' }">
    <div class="a-w a-sec a-stack a-stack--l">
      <div class="a-split-head"><TTitle path="title" :value="p.title" /><TButton v-if="p.more" :link="p.link" class="a-link" source="cartoes">{{ company.text(p.more) }}</TButton></div>
      <div class="a-grid" :class="{ 'a-grid--sq': p.shape === 'quadrada' }">
        <div v-for="(c, i) in p.items" :key="i" class="a-card"><img v-if="c.image" :src="c.image" alt="" loading="lazy"><RhText tag="h3" :path="`items.${i}.title`" :value="c.title" ph="Título" /><RhText v-if="c.text || editing" tag="p" :path="`items.${i}.text`" :value="c.text" ph="Texto (opcional)" ml /></div>
      </div>
    </div>
  </section>
</template>
