<script setup lang="ts">
/** Cabeçalho e rodapé vêm do conteúdo do site; as cores e a fonte, da aparência escolhida no painel. */
const route = useRoute()
const bare = computed(() => route.meta.rhBare === true)
const { content, global } = useRhSite()
const vars = computed(() => templateThemeVars(content.value?.theme))
const header = computed(() => global('header'))
const footer = computed(() => global('footer'))
</script>

<template>
  <div class="tpl" :style="vars">
    <a class="a-skip" href="#conteudo">Pular para o conteúdo</a>
    <RhSiteSection v-if="header && !bare" :section="header" label="Cabeçalho" />
    <main id="conteudo" class="tpl-main">
      <slot />
    </main>
    <RhSiteSection v-if="footer && !bare" :section="footer" label="Rodapé" />
  </div>
</template>
