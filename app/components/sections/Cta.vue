<script setup lang="ts">
// Chamada colorida, com ou sem foto.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
</script>

<template>
  <section class="a-pad">
    <div class="a-cta" :class="{ 'a-cta--pic': p.image }">
      <div class="a-cta__in"><div class="a-stack"><TTitle path="title" :value="p.title" /><RhText tag="p" class="a-lead" path="text" :value="p.text" ph="Texto" ml /></div><TButton v-if="p.button" :link="p.link" class="a-btn a-btn--white" source="chamada">{{ company.text(p.button) }}</TButton></div>
      <img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" loading="lazy">
    </div>
  </section>
</template>
