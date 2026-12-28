<script setup lang="ts">
/**
 * Formulário de contato ou de demonstração: registra o lead no painel da empresa (que recebe o
 * aviso) e confirma aqui mesmo; o WhatsApp é um botão opcional. Conta como lead no Analytics e no
 * Meta (generate_lead). Os campos com rótulo ou opções vazias não aparecem.
 */
const props = withDefaults(defineProps<{ p: Record<string, any>, source?: string }>(), { source: 'formulario' })
const { editing, global } = useRhSite()
const company = useRhCompany()
const form = reactive({ name: '', company: '', email: '', phone: '', city: '', segment: '', topic: '', message: '', website: '', extra: false, ok: false })
const topics = computed(() => templateList(props.p.topics))
const segments = computed(() => templateList(props.p.segments))
const symbol = computed(() => global('header')?.props?.symbol)
const { submit: record, state, status, continueUrl } = useLead()
const label = (v: unknown) => company.text(String(v ?? ''))

function submit() {
  if (editing.value) return
  const details = [
    form.company && `${label(props.p.companyLabel)}: ${form.company}`,
    form.segment && `${label(props.p.segmentsLabel)}: ${form.segment}`,
    form.city && `Cidade: ${form.city}`,
    form.extra && `[x] ${label(props.p.extra)}`,
    form.message
  ].filter(Boolean) as string[]
  void record(
    { name: form.name, email: form.email, phone: form.phone, subject: form.topic, website: form.website, message: details.join('\n') },
    [label(props.p.intro) || 'Olá! Vim pelo site.', `Nome: ${form.name}`, `E-mail: ${form.email}`, `WhatsApp: ${form.phone}`, form.topic && `${label(props.p.topicsLabel)}: ${form.topic}`, ...details],
    props.source
  )
}
</script>

<template>
  <div v-if="state === 'saved'" class="a-form a-done" role="status">
    <img v-if="symbol" :src="symbol" alt="" width="96" height="96">
    <h2>{{ label(p.doneTitle) || 'Recebemos o seu contato.' }}</h2>
    <p class="a-lead">{{ label(p.doneText) }}</p>
    <a v-if="continueUrl" :href="continueUrl" target="_blank" rel="noopener" data-rh-lead="off" class="a-btn a-btn--line">Continuar no WhatsApp</a>
  </div>
  <form v-else class="a-form" @submit.prevent="submit">
    <div :class="{ 'a-two': p.companyLabel }">
      <label class="a-f">Seu nome<input v-model="form.name" required maxlength="120" autocomplete="name"></label>
      <label v-if="p.companyLabel" class="a-f"><RhText path="companyLabel" :value="p.companyLabel" ph="Nome do negócio" /><input v-model="form.company" required maxlength="120" autocomplete="organization"></label>
    </div>
    <div class="a-two">
      <label class="a-f">E-mail<input v-model="form.email" type="email" required maxlength="160" autocomplete="email"></label>
      <label class="a-f">WhatsApp<input v-model="form.phone" type="tel" required maxlength="30" autocomplete="tel"></label>
    </div>
    <div v-if="segments.length || p.city === 'sim'" :class="{ 'a-two': segments.length && p.city === 'sim' }">
      <label v-if="segments.length" class="a-f"><RhText path="segmentsLabel" :value="p.segmentsLabel" ph="Tipo" /><select v-model="form.segment" required><option value="" disabled>Escolha</option><option v-for="s in segments" :key="s">{{ s }}</option></select></label>
      <label v-if="p.city === 'sim'" class="a-f">Cidade<input v-model="form.city" required maxlength="80" autocomplete="address-level2"></label>
    </div>
    <label v-if="topics.length" class="a-f"><RhText path="topicsLabel" :value="p.topicsLabel" ph="Assunto" /><select v-model="form.topic" required><option value="" disabled>Escolha</option><option v-for="t in topics" :key="t">{{ t }}</option></select></label>
    <label v-if="p.message === 'sim'" class="a-f">Mensagem<textarea v-model="form.message" rows="4" maxlength="2000" /></label>
    <label v-if="p.extra" class="a-check"><input v-model="form.extra" type="checkbox"> <RhText path="extra" :value="p.extra" ph="Opção extra" /></label>
    <label class="a-check"><input v-model="form.ok" type="checkbox" required> <RhText path="consent" :value="p.consent" ph="Concordo com o uso dos meus dados para o contato." /></label>
    <input v-model="form.website" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" class="a-sr">
    <button class="a-btn a-btn--full" type="submit" :disabled="state === 'sending'"><RhText path="button" :value="p.button" ph="Enviar" /></button>
    <p v-if="state" class="a-small" role="status">{{ status }}</p>
    <a v-if="continueUrl" :href="continueUrl" target="_blank" rel="noopener" data-rh-lead="off" class="a-btn a-btn--line a-btn--full">Continuar no WhatsApp</a>
  </form>
</template>
