<script setup lang="ts">
// Tabela de comparação; a última coluna vem em destaque.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const rows = computed(() => templateParts(company.text(p.value.rows)))
</script>

<template>
  <section :id="p.anchor || undefined" class="a-sand">
    <div class="a-w a-sec a-stack a-stack--l">
      <div class="a-split-head"><TTitle path="title" :value="p.title" /><RhText tag="p" class="a-lead" path="text" :value="p.text" ph="Texto" ml /></div>
      <div class="a-cmp" tabindex="0" role="group" aria-label="Comparação, role para o lado se necessário">
        <table class="a-t"><thead><tr><th v-for="(c, i) in rows[0]" :key="i" scope="col">{{ c }}</th></tr></thead><tbody><tr v-for="(r, i) in rows.slice(1)" :key="i"><component :is="j ? 'td' : 'th'" v-for="(c, j) in r" :key="j" :scope="j ? undefined : 'row'">{{ c }}</component></tr></tbody></table>
      </div>
    </div>
  </section>
</template>
