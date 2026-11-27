<script setup lang="ts">
// Site de página única: qualquer outro caminho deve responder 404, não repetir a home.
if (import.meta.server && useRequestURL().pathname !== '/') {
  showError({ statusCode: 404, statusMessage: 'Not Found' })
}

const home = `${company.url}/`
const orgId = `${home}#organization`
const siteId = `${home}#website`

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': orgId,
      name: company.name,
      url: home,
      logo: company.logo,
      image: company.logo,
      description: company.description,
      address: {
        '@type': 'PostalAddress',
        addressLocality: company.city,
        addressRegion: company.region,
        addressCountry: company.country
      },
      areaServed: [
        { '@type': 'City', name: 'Blumenau' },
        { '@type': 'State', name: 'Santa Catarina' },
        { '@type': 'Country', name: 'Brasil' }
      ],
      knowsAbout: company.expertise,
      sameAs: company.sameAs,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        url: company.whatsapp,
        availableLanguage: 'pt-BR'
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Serviços da EasyIA',
        itemListElement: company.services.map((service) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', ...service, provider: { '@id': orgId } }
        }))
      }
    },
    {
      '@type': 'WebSite',
      '@id': siteId,
      url: home,
      name: company.name,
      inLanguage: 'pt-BR',
      publisher: { '@id': orgId }
    },
    {
      '@type': ['WebPage', 'FAQPage'],
      '@id': `${home}#webpage`,
      url: home,
      isPartOf: { '@id': siteId },
      about: { '@id': orgId },
      inLanguage: 'pt-BR',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer }
      }))
    }
  ]
}

useHead({
  link: [{ rel: 'canonical', href: home }],
  meta: [{ property: 'og:url', content: home }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(graph) }]
})
</script>

<template>
  <div class="relative min-h-screen overflow-x-hidden">
    <SiteHeader />
    <main>
      <HeroSection />
      <MarqueeStrip />
      <SolutionsSection />
      <ProcessSection />
      <ApplicationsSection />
      <AboutSection />
      <FaqSection />
      <FinalCTA />
    </main>
    <SiteFooter />
  </div>
</template>
