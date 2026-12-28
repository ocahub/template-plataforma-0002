<script setup lang="ts">
// Faixa escura com foto: no meio da página ou como topo dela (aí o título é o principal).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
</script>

<template>
  <section class="a-pad">
    <div class="a-ban" :class="[p.photo === 'lateral' ? 'a-ban--side' : 'a-ban--full', { 'a-ban--flip': p.flip === 'sim' }]">
      <img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" :loading="p.top === 'sim' ? 'eager' : 'lazy'">
      <div class="a-w a-stack">
        <TTitle :tag="p.top === 'sim' ? 'h1' : 'h2'" class="a-big" path="title" :value="p.title" />
        <RhText tag="p" class="a-lead" path="text" :value="p.text" ph="Texto" ml />
        <TButton v-if="p.button" :link="p.link" class="a-btn a-btn--white" source="faixa">{{ company.text(p.button) }}</TButton>
      </div>
    </div>
  </section>
</template>
