<script setup lang="ts">
// Rodapé: marca, links, contatos e a linha legal.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const store = useRhStore()
const company = useRhCompany()
const blog = useRhBlogInfo()
const v = computed(() => company.values.value)
const insta = computed(() => String(v.value.instagram ?? '').replace(/^@/, ''))
const links = (t: string) => templateLines(t).filter(l => l.link !== '/artigos' || blog.enabled)
</script>

<template>
  <footer class="a-foot"><div class="a-w">
    <div class="a-foot__t">
      <div class="a-stack"><BrandMark light /><RhText tag="p" path="about" :value="p.about" ph="Sobre" ml /></div>
      <nav aria-label="Rodapé"><TButton v-for="l in links(p.links)" :key="l.label" :link="l.link" source="rodape">{{ company.text(l.label) }}</TButton></nav>
      <div class="a-foot__c">
        <RhWhatsappButton v-if="v.whatsapp" source="rodape">{{ v.whatsapp }}</RhWhatsappButton>
        <a v-if="v.email" :href="`mailto:${v.email}`" @click="rhTrack('contact', { method: 'email', origem: 'rodape' })">{{ v.email }}</a>
        <a v-if="insta" :href="`https://www.instagram.com/${insta}/`" target="_blank" rel="noopener" @click="rhTrack('contact', { method: 'instagram', origem: 'rodape' })">@{{ insta }}</a>
      </div>
    </div>
    <div class="a-foot__b"><span>© {{ new Date().getFullYear() }} {{ store?.name }}<template v-if="p.note"> · {{ company.text(p.note) }}</template></span><span><TButton v-for="l in links(p.legal)" :key="l.label" :link="l.link" source="rodape">{{ company.text(l.label) }}</TButton><RhCookiePreferences /></span></div>
  </div></footer>
</template>
