<script setup lang="ts">
// A faixa do dinheiro: começa larga e estreita a cada etapa, com uma perda em cada uma (cinco etapas).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const items = computed(() => ((p.value.items ?? []) as { stage: string, loss: string }[]).slice(0, 5))
const X = [30, 250, 470, 690, 910]
const LOSS = [107, 320, 548, 764, 981]
// O texto da perda em até duas linhas equilibradas.
function two(text: string) {
  const w = company.text(text).split(' ')
  let cut = 1
  for (let i = 1; i < w.length; i++) if (Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length) < Math.abs(w.slice(0, cut).join(' ').length - w.slice(cut).join(' ').length)) cut = i
  return [w.slice(0, cut).join(' '), w.slice(cut).join(' ')]
}
const label = computed(() => `${items.value.map(i => `${i.stage}: ${i.loss}`).join('; ')}. ${p.value.end}: ${p.value.endText}.`)
</script>

<template>
  <section :id="p.anchor || undefined" class="a-w a-sec a-stack a-stack--l">
    <TTitle path="title" :value="p.title" />
    <div class="a-flow" tabindex="0" role="group" aria-label="Role para o lado para ver todas as etapas">
      <svg viewBox="0 0 1160 400" role="img" :aria-label="company.text(label)">
        <path d="M0 70H1160V130H910V152H690V180H470V216H250V236H30V270H0Z" fill="var(--taupe)" />
        <path d="M985 70H1160V130H985Z" fill="var(--n)" />
        <g fill="var(--b)"><path d="M30 236C95 236 124 262 124 320V340H90V320C90 288 70 270 30 270Z" /><path d="M250 216C305 216 330 252 330 310V340H310V310C310 262 290 236 250 236Z" /><path d="M470 180C540 180 566 226 566 296V340H530V296C530 244 512 216 470 216Z" /><path d="M690 152C752 152 778 200 778 274V340H750V274C750 212 730 180 690 180Z" /><path d="M910 130C968 130 992 180 992 250V340H970V250C970 188 950 152 910 152Z" /></g>
        <g fill="var(--ink)" font-size="19" font-weight="600"><text v-for="(x, i) in items" :key="i" :x="X[i]" y="48">{{ company.text(x.stage) }}</text><text x="1160" y="48" text-anchor="end">{{ company.text(p.end) }}</text></g>
        <g fill="var(--mut)" font-size="16" text-anchor="middle"><text v-for="(x, i) in items" :key="i" :x="LOSS[i]" y="366"><tspan v-for="(l, j) in two(x.loss)" :key="j" :x="LOSS[i]" :dy="j ? 21 : 0">{{ l }}</tspan></text></g>
        <text x="1072" y="106" fill="#fff" font-size="17" font-weight="600" text-anchor="middle">{{ company.text(p.endText) }}</text>
      </svg>
    </div>
  </section>
</template>
