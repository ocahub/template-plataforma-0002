<script setup lang="ts">
// A marca: o símbolo do cabeçalho (ou o claro, no fundo escuro) com o nome ao lado; o que
// estiver entre *asteriscos* no nome sai mais leve. Só com logotipo da loja, vale ele.
const props = withDefaults(defineProps<{ light?: boolean }>(), { light: false })
const { global } = useRhSite()
const store = useRhStore()
const company = useRhCompany()
const p = computed(() => (global('header')?.props ?? {}) as Record<string, any>)
const symbol = computed(() => (props.light && p.value.symbolLight) || p.value.symbol || '')
const parts = computed(() => (company.text(p.value.logo) || store.value?.name || '').split(/\*([^*]+)\*/).map((text, i) => ({ text, soft: i % 2 === 1 })).filter(x => x.text))
</script>

<template>
  <span class="a-logo" :class="{ 'a-logo--light': light }">
    <img v-if="symbol || store?.logoUrl" :src="symbol || store?.logoUrl || ''" :alt="symbol ? '' : store?.name" width="48" height="48">
    <span v-if="symbol || !store?.logoUrl"><template v-for="(x, i) in parts" :key="i"><span v-if="x.soft">{{ x.text }}</span><template v-else>{{ x.text }}</template></template></span>
  </span>
</template>
