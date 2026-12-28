<script setup lang="ts">
// Contato ou demonstração: texto, canais (de Loja › Contatos do site), próximos passos e o formulário.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const v = computed(() => company.values.value)
const next = computed(() => templateList(p.value.next))
const insta = computed(() => String(v.value.instagram ?? '').replace(/^@/, ''))
</script>

<template>
  <section class="a-sand">
    <div class="a-w a-sec a-ct">
      <div class="a-stack">
        <TTitle tag="h1" path="title" :value="p.title" />
        <RhText tag="p" class="a-lead" path="text" :value="p.text" ph="Texto" ml />
        <dl v-if="p.channels === 'sim'" class="a-ch">
          <div v-if="v.whatsapp"><dt>WhatsApp</dt><dd><RhWhatsappButton source="contato" :message="company.text(p.intro)">{{ v.whatsapp }}</RhWhatsappButton></dd></div>
          <div v-if="v.email"><dt>E-mail</dt><dd><a :href="`mailto:${v.email}`" @click="rhTrack('contact', { method: 'email', origem: 'contato' })">{{ v.email }}</a></dd></div>
          <div v-if="insta"><dt>Instagram</dt><dd><a :href="`https://www.instagram.com/${insta}/`" target="_blank" rel="noopener" @click="rhTrack('contact', { method: 'instagram', origem: 'contato' })">@{{ insta }}</a></dd></div>
          <div v-if="p.hours"><dt>Atendimento</dt><dd><RhText path="hours" :value="p.hours" ph="Dias e horários" /></dd></div>
        </dl>
        <template v-if="next.length"><RhText tag="h2" class="a-h3" path="nextTitle" :value="p.nextTitle" ph="O que acontece depois" /><ol class="a-next"><li v-for="(x, i) in next" :key="i"><strong>{{ i + 1 }}</strong><span>{{ company.text(x) }}</span></li></ol></template>
        <img v-if="p.image" class="a-ct__img" :src="p.image" alt="" loading="lazy">
      </div>
      <LeadForm :p="p" :source="p.source || 'contato'" />
    </div>
  </section>
</template>
