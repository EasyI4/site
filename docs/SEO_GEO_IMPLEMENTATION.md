# Implementação (27/11/2026)

| Arquivo | Mudança |
| --- | --- |
| `utils/company.ts` | Informações institucionais usadas no JSON-LD |
| `utils/faq.ts`, `components/FaqSection.vue` | 7 perguntas e respostas visíveis |
| `app.vue` | JSON-LD (Organization/ProfessionalService, WebSite, WebPage/FAQPage, Service), canonical, og:url, 404 real |
| `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt` | Criados |
| `nuxt.config.ts` | Descrição com Blumenau; novo favicon |
| `components/SiteHeader.vue`, `components/SiteFooter.vue` | Link "Perguntas"; localização no rodapé |
| `public/favicon.png`, `public/apple-touch-icon.png` | Logo na aba do navegador |

## Decisões

- Sem dependências novas.
- Nenhum endereço, telefone formatado, e-mail, CNPJ ou avaliação foi inventado. O contato é o link de WhatsApp já existente.
- Os números de marketing da home ficaram fora do JSON-LD e do llms.txt.
- `llms.txt` é uma convenção emergente, sem garantia de uso pelos mecanismos.
- `public/favicon.svg` (antigo) não é mais referenciado, mas foi mantido.
- Ao criar uma rota nova, ajustar a regra de 404 em `app.vue` e o `sitemap.xml`.

## Testes

Build de produção e servidor local: home, robots, sitemap, llms.txt e ícones com 200; URL inexistente com 404; JSON-LD é JSON válido; um único H1; FAQ abre ao clicar; sem erros no console.

Não executados: Rich Results Test, validador do Schema.org, Lighthouse, TypeScript e lint (o projeto não tem scripts para os dois últimos). Nada foi publicado.
