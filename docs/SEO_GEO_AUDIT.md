# Auditoria SEO e GEO (27/11/2026)

Escopo: foco em GEO. Performance, Core Web Vitals e acessibilidade **não foram medidos**.

## Diagnóstico técnico

- Nuxt 3 (Vue 3) com SSR Nitro, Tailwind, sem rotas (`pages/`) e sem banco de dados.
- Hospedagem Heroku. Site de página única.
- Domínio em produção deste código: `https://easyiasite.com` (`www` redireciona para ele).
- `https://easyia.space` serve outra página, com o título "EasyIA - Soluções de Inteligência Artificial".
- Sem analytics.

## Problemas encontrados (antes das mudanças)

Críticos:
- `robots.txt`, `sitemap.xml` e `llms.txt` respondiam 200 com o HTML da home.
- Qualquer URL inexistente respondia 200 (soft 404).
- Sem dados estruturados e sem canonical.
- Nenhuma menção a Blumenau no site.

Outros:
- Dois domínios com apresentações diferentes da empresa.
- Links `#` no rodapé: Privacidade, Termos de Uso, Documentação e Status do Sistema.
- Números sem evidência pública no site: "50+ projetos", "98% de satisfação", "+10 anos", "24/7", "no ar em 3 meses".
- Imagem de compartilhamento hospedada em serviço externo (i.ibb.co).
- README descreve componentes que não existem.

## Performance e arquitetura

- Fontes carregadas por `@import` no CSS, o que bloqueia a renderização.
- Uma única URL limita os temas pelos quais o site pode ser encontrado.

## Oportunidades de GEO

- Identidade em texto claro: quem é, onde está, o que faz.
- Respostas diretas a perguntas reais.
- Páginas por serviço, cases verificáveis e artigos assinados.

## Plano e prioridades

1. Feito: robots, sitemap, llms.txt, canonical, 404, JSON-LD, FAQ e localização.
2. Publicar (deploy) e verificar no Google Search Console e no Bing Webmaster Tools.
3. Alinhar ou redirecionar o domínio easyia.space.
4. Criar páginas de serviço e a página de Blumenau.
5. Publicar cases e artigos revisados.
