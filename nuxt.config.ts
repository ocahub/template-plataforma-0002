// Template plataforma 0002 "Colheita": site de um sistema com consultoria de implantação (o app por dentro,
// comparação, etapas, demonstração, contato e artigos). O blog da plataforma aqui se chama "Artigos" e mora em
// /artigos. As páginas a tenant edita em Loja › Site › Editar páginas.
export default defineNuxtConfig({
  modules: ['@ocahub/kit'],
  compatibilityDate: '2026-10-01',
  devtools: { enabled: false },

  rhfactor: {
    storeId: process.env.RHFACTOR_STORE_ID ?? '',
    apiBase: process.env.RHFACTOR_API_BASE ?? 'http://localhost:8085',
    iamBase: process.env.RHFACTOR_IAM_BASE ?? 'http://localhost:8080',
    contractsBase: process.env.RHFACTOR_CONTRACTS_BASE ?? 'http://localhost:8082',
    paymentsBase: process.env.RHFACTOR_PAYMENTS_BASE ?? 'http://localhost:8089',
    // A inicial é do template; a prateleira do kit (se a loja tiver produtos) fica em /loja.
    pages: { shelf: '/loja', blog: '/artigos' },
    siteContent: true
  },

  // O painel e o Instagram montam o link do post como /blog/{post}: aqui é /artigos/{post}.
  routeRules: {
    '/blog': { redirect: { to: '/artigos', statusCode: 301 } },
    '/blog/**': { redirect: { to: '/artigos/**', statusCode: 301 } }
  },

  // Cada tipo de seção é um componente global Section{Tipo}: o kit monta a página pelo tipo.
  components: [
    { path: '~/components/sections', prefix: 'Section', global: true },
    '~/components'
  ],

  css: ['~/assets/css/template.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&family=Figtree:wght@400;500;600;700&display=swap' }
      ]
    }
  }
})
