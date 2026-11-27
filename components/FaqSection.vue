<template>
  <section id="perguntas" class="relative py-24 lg:py-32">
    <div class="container-px">
      <div class="mb-14 flex flex-col items-center gap-5" v-reveal>
        <SectionBadge label="Perguntas frequentes" />
        <SectionTitle subtitle="Respostas diretas sobre a EasyIA, agentes de IA e automação empresarial.">
          IA empresarial, <span class="text-brand">sem enrolação</span>
        </SectionTitle>
      </div>

      <div class="mx-auto max-w-3xl space-y-3">
        <details v-for="item in faq" :key="item.question" class="card group p-6">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4">
            <h3 class="font-sans text-base font-semibold text-ink">{{ item.question }}</h3>
            <span aria-hidden="true" class="text-xl text-brand transition-transform group-open:rotate-45">+</span>
          </summary>
          <p class="mt-4 text-sm leading-relaxed text-muted">{{ item.answer }}</p>
        </details>
      </div>
    </div>
  </section>
</template>
