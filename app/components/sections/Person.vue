<script setup lang="ts">
// Uma pessoa da equipe, em fundo escuro. Sem retrato, só o texto.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="a-pad">
    <div class="a-dark"><div class="a-w a-person" :class="{ 'a-person--pic': p.image }">
      <img v-if="p.image" :src="p.image" :alt="p.name" loading="lazy">
      <div class="a-stack"><RhText tag="h2" path="name" :value="p.name" ph="Nome" /><RhText tag="p" class="a-person__r" path="role" :value="p.role" ph="Função" /></div>
      <div class="a-stack"><RhText tag="p" class="a-lead" path="text" :value="p.text" ph="Texto" ml /><RhText v-if="p.text2 || editing" tag="p" path="text2" :value="p.text2" ph="Segundo texto (opcional)" ml /></div>
    </div></div>
  </section>
</template>
