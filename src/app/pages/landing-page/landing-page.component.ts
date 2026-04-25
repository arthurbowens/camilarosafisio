import { Component } from '@angular/core';
import { CtaButtonComponent } from '../../components/cta-button/cta-button.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { SectionComponent } from '../../components/section/section.component';
import { landingPageContent } from './landing-page.content';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [HeroComponent, SectionComponent, CtaButtonComponent],
  template: `
    <div class="bg-[#FFFFFF] text-[#1F2937]">
      <header class="sticky top-0 z-40 border-b border-[#6FBF8F]/20 bg-[#FFFFFF]/95 backdrop-blur">
        <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
          <a href="#" class="text-sm font-bold uppercase tracking-[0.2em] text-[#1F2937]">
            Pilates Clínico
          </a>
          <nav class="hidden items-center gap-6 text-sm font-medium text-[#6B7280] md:flex">
            <a href="#aprendizado" class="transition hover:text-[#1F2937]">Aprendizado</a>
            <a href="#modulos" class="transition hover:text-[#1F2937]">Módulos</a>
            <a href="#informacoes" class="transition hover:text-[#1F2937]">Informações</a>
          </nav>
        </div>
      </header>

      <app-hero
        [headline]="content.hero.headline"
        [subheadline]="content.hero.subheadline"
        [bullets]="content.hero.bullets"
        [ctaLabel]="content.hero.ctaText"
        [whatsAppPhone]="content.whatsappPhone"
        [whatsAppMessage]="content.whatsappMessage"
      />

      <app-section
        sectionId="autoridade"
        eyebrow="Prova e autoridade"
        [title]="content.authority.title"
        [subtitle]="content.authority.description"
      >
        <div class="grid gap-6 md:grid-cols-2">
          <div class="rounded-2xl border border-[#6FBF8F]/25 bg-[#FFFFFF] p-6 shadow-sm">
            <p class="text-lg font-semibold text-[#1F2937]">Curso profissional com aplicação prática</p>
            <p class="mt-3 text-[#6B7280]">
              Mais do que teoria, você vai aprender exatamente o que fazer na prática com pacientes
              reais, evitando erros comuns que podem piorar a dor e prejudicar seu atendimento.
            </p>
          </div>
          <div class="overflow-hidden rounded-2xl border border-[#6FBF8F]/25 bg-[#FFFFFF] shadow-sm">
            <img
              src="/assets/curso-pilates-placeholder.svg"
              alt="Espaço reservado para imagem ou vídeo do curso"
              class="h-full w-full object-cover"
            />
          </div>
        </div>
      </app-section>

      <app-section
        sectionId="aprendizado"
        eyebrow="O que você vai aprender"
        title="Conteúdo pensado para atuação clínica de verdade"
      >
        <div class="grid gap-4 md:grid-cols-2">
          @for (topic of content.learningTopics; track topic) {
            <article class="rounded-xl border border-[#6FBF8F]/25 bg-[#FFFFFF] p-5 shadow-sm">
              <p class="flex items-center gap-3 font-semibold text-[#1F2937]">
                <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#6FBF8F]/20 text-[#1F2937]">
                  ✚
                </span>
                {{ topic }}
              </p>
            </article>
          }
        </div>
      </app-section>

      <app-section
        sectionId="diferenciais"
        eyebrow="Diferenciais"
        title="O que torna essa formação única"
      >
        <div class="grid gap-4 md:grid-cols-3">
          @for (differential of content.diferencials; track differential) {
            <div class="rounded-xl bg-[#6FBF8F] p-[1px]">
              <p class="rounded-xl bg-[#FFFFFF] px-4 py-5 text-sm font-semibold text-[#1F2937] md:text-base">
                {{ differential }}
              </p>
            </div>
          }
        </div>
      </app-section>

      <app-section sectionId="modulos" eyebrow="Sobre o curso" title="Módulos da formação">
        <div class="grid gap-5 md:grid-cols-2">
          @for (module of content.modules; track module.title) {
            <article class="rounded-2xl border border-[#6FBF8F]/25 bg-[#FFFFFF] p-6 shadow-sm">
              <h3 class="text-xl font-bold text-[#1F2937]">{{ module.title }}</h3>
              <ul class="mt-4 space-y-2 text-[#6B7280]">
                @for (topic of module.topics; track topic) {
                  <li class="flex gap-2">
                    <span class="text-[#6FBF8F]">•</span>
                    <span>{{ topic }}</span>
                  </li>
                }
              </ul>
            </article>
          }
        </div>
      </app-section>

      <app-section sectionId="publico" eyebrow="Para quem é" title="Perfil ideal para esta formação">
        <ul class="grid gap-4 md:grid-cols-3">
          @for (item of content.audience; track item) {
            <li class="rounded-xl border border-[#6FBF8F]/25 bg-[#FFFFFF] p-5 text-center font-semibold shadow-sm">
              {{ item }}
            </li>
          }
        </ul>
      </app-section>

      <app-section
        sectionId="resultado"
        eyebrow="Resultado final"
        title="Ao concluir o curso, você estará pronta para crescer"
      >
        <div class="rounded-2xl border border-[#6FBF8F]/35 bg-[#F7F9FA] p-6 md:p-8">
          <p class="text-lg font-semibold leading-relaxed text-[#1F2937] md:text-xl">
            {{ content.finalResult }}
          </p>
        </div>
      </app-section>

      <app-section sectionId="informacoes" eyebrow="Informações do curso" title="Dados da próxima turma">
        <div class="grid gap-4 md:grid-cols-3">
          <article class="rounded-xl border border-[#6FBF8F]/25 bg-[#FFFFFF] p-5 shadow-sm">
            <h3 class="text-sm font-semibold uppercase tracking-[0.18em] text-[#6B7280]">Datas</h3>
            <ul class="mt-3 space-y-1 text-lg font-bold text-[#1F2937]">
              @for (date of content.dates; track date) {
                <li>{{ date }}</li>
              }
            </ul>
          </article>

          <article class="rounded-xl border border-[#6FBF8F]/25 bg-[#FFFFFF] p-5 shadow-sm">
            <h3 class="text-sm font-semibold uppercase tracking-[0.18em] text-[#6B7280]">
              Carga horária
            </h3>
            <p class="mt-3 text-lg font-bold text-[#1F2937]">{{ content.workload }}</p>
          </article>

          <article class="rounded-xl border border-[#6FBF8F]/25 bg-[#FFFFFF] p-5 shadow-sm">
            <h3 class="text-sm font-semibold uppercase tracking-[0.18em] text-[#6B7280]">Formato</h3>
            <p class="mt-3 text-lg font-bold text-[#1F2937]">{{ content.format }}</p>
          </article>
        </div>
      </app-section>

      <section class="bg-[#F7F9FA] py-14">
        <div class="mx-auto max-w-4xl px-4 text-center md:px-8">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-[#6FBF8F]">Últimas vagas</p>
          <h2 class="mt-4 text-3xl font-bold text-[#1F2937] md:text-4xl">{{ content.finalCta.urgencyText }}</h2>
          <p class="mx-auto mt-4 max-w-2xl text-[#6B7280]">
            Garanta sua vaga agora antes que as próximas turmas sejam preenchidas.
          </p>
          <div class="mt-8 flex justify-center">
            <app-cta-button
              [label]="content.finalCta.buttonText"
              [phone]="content.whatsappPhone"
              [message]="content.whatsappMessage"
            />
          </div>
        </div>
      </section>

      <footer class="border-t border-[#6FBF8F]/20 bg-[#FFFFFF]">
        <div class="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-8">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.2em] text-[#6FBF8F]">Formação</p>
            <h3 class="mt-3 text-xl font-bold text-[#1F2937]">{{ content.footer.brand }}</h3>
            <p class="mt-4 text-sm leading-relaxed text-[#6B7280]">
              {{ content.footer.supportText }}
            </p>
          </div>

          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.2em] text-[#6FBF8F]">Navegação</p>
            <nav class="mt-4 space-y-3 text-sm font-medium text-[#6B7280]">
              <a href="#aprendizado" class="block transition hover:text-[#1F2937]">O que você vai aprender</a>
              <a href="#modulos" class="block transition hover:text-[#1F2937]">Módulos</a>
              <a href="#informacoes" class="block transition hover:text-[#1F2937]">Informações do curso</a>
            </nav>
          </div>

          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.2em] text-[#6FBF8F]">Contato</p>
            <div class="mt-4 space-y-3 text-sm text-[#6B7280]">
              <p>{{ content.footer.email }}</p>
              <p>{{ content.footer.instagram }}</p>
            </div>
            <div class="mt-5">
              <app-cta-button
                label="Falar no WhatsApp"
                [phone]="content.whatsappPhone"
                [message]="content.whatsappMessage"
              />
            </div>
          </div>
        </div>

        <div class="border-t border-[#6FBF8F]/20 px-4 py-4 text-center text-xs text-[#6B7280] md:px-8">
          {{ content.footer.legalText }}
        </div>
      </footer>

      <div class="fixed bottom-4 left-4 right-4 z-50 md:hidden">
        <app-cta-button
          [label]="content.finalCta.buttonText"
          [phone]="content.whatsappPhone"
          [message]="content.whatsappMessage"
        />
      </div>
    </div>
  `
})
export class LandingPageComponent {
  protected readonly content = landingPageContent;
}
