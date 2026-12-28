<script setup lang="ts">
/**
 * Uma tela ilustrativa do sistema, desenhada com os dados que a empresa digita: uma linha por
 * item, as partes separadas por "|". *Texto* vira etiqueta; **texto**, etiqueta forte.
 *   tabela: a primeira linha é o cabeçalho.   etiquetas: Nome | detalhe | linha | linha em negrito
 *   lista: [x] Tarefa | quantidade            barras: Nome | 0 a 100         avisos: Título | texto
 */
const props = defineProps<{ kind?: string | null, title?: string | null, note?: string | null, rows?: string | null }>()
const company = useRhCompany()
const lines = computed(() => templateParts(company.text(props.rows)))
const kind = computed(() => props.kind || 'tabela')
const head = computed(() => lines.value[0] ?? [])
const body = computed(() => lines.value.slice(1))
const width = (v?: string) => `${Math.min(100, Math.max(0, Number(v) || 0))}%`
</script>

<template>
  <div class="a-app">
    <div class="a-app__in" tabindex="0" role="group" :aria-label="`Tela ilustrativa: ${title || 'sistema'}`">
      <p v-if="title" class="a-app__t">{{ company.text(title) }}</p>
      <p v-if="note" class="a-app__n">{{ company.text(note) }}</p>
      <table v-if="kind === 'tabela'" class="a-t">
        <thead><tr><th v-for="(c, i) in head" :key="i" scope="col">{{ c }}</th></tr></thead>
        <tbody>
          <tr v-for="(r, i) in body" :key="i">
            <component :is="j ? 'td' : 'th'" v-for="(c, j) in r" :key="j" :scope="j ? undefined : 'row'"><span v-if="templateCell(c).tag" class="a-tag" :class="{ 'a-tag--on': templateCell(c).tag === 'strong' }">{{ templateCell(c).text }}</span><template v-else>{{ c }}</template></component>
          </tr>
        </tbody>
      </table>
      <ul v-else-if="kind === 'etiquetas'" class="a-labels">
        <li v-for="(r, i) in lines" :key="i" :class="{ on: !i }"><b>{{ r[0] }}</b><small>{{ r[1] }}</small><span>{{ r[2] }}<br><strong>{{ r[3] }}</strong></span></li>
      </ul>
      <ul v-else-if="kind === 'lista'" class="a-todo">
        <li v-for="(r, i) in lines" :key="i"><i :class="{ on: /^\[x\]/i.test(r[0] ?? '') }" aria-hidden="true" /><b>{{ (r[0] ?? '').replace(/^\[.?\]\s*/, '') }}<span v-if="/^\[x\]/i.test(r[0] ?? '')" class="a-sr"> (feito)</span></b><span>{{ r[1] }}</span></li>
      </ul>
      <ul v-else-if="kind === 'barras'" class="a-bars">
        <li v-for="(r, i) in lines" :key="i"><b>{{ r[0] }}</b><span><i :style="{ width: width(r[1]) }" /></span></li>
      </ul>
      <ul v-else class="a-tips"><li v-for="(r, i) in lines" :key="i"><b>{{ r[0] }}</b><span>{{ r[1] }}</span></li></ul>
    </div>
  </div>
</template>
