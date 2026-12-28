<script setup lang="ts">
// Abertura: título, texto, botões e a foto com um cartão do sistema por cima.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
</script>

<template>
  <section class="a-sand">
    <div class="a-w a-hero">
      <div class="a-stack">
        <TTitle tag="h1" path="title" :value="p.title" />
        <RhText tag="p" class="a-lead" path="text" :value="p.text" ph="Texto" ml />
        <div class="a-act">
          <TButton v-if="p.button" :link="p.link" class="a-btn" source="abertura">{{ company.text(p.button) }}</TButton>
          <TButton v-if="p.button2" :link="p.link2" class="a-btn a-btn--line" source="abertura">{{ company.text(p.button2) }}</TButton>
        </div>
      </div>
      <div class="a-hero__pic">
        <img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" fetchpriority="high">
        <AppScreen v-if="p.cardRows" class="a-hero__card" kind="tabela" :title="p.cardTitle" :rows="p.cardRows" />
      </div>
    </div>
  </section>
</template>
