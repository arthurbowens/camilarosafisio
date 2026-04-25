import { Component, input } from '@angular/core';
import { CtaButtonComponent } from '../cta-button/cta-button.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CtaButtonComponent],
  template: `
    <section class="relative overflow-hidden bg-[#FFFFFF] py-16 text-[#1F2937] md:py-24">
      <div
        class="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_top_right,_#F2D6D6_0%,_transparent_40%)]"
      ></div>

      <div class="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:px-8">
        <div>
          <p class="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-[#6FBF8F]">
            Formação presencial em Pilates clínico
          </p>
          <h1 class="text-3xl font-bold leading-tight md:text-5xl">
            {{ headline() }}
          </h1>
          <p class="mt-5 max-w-xl text-base leading-relaxed text-[#6B7280] md:text-lg">
            {{ subheadline() }}
          </p>

          <ul class="mt-8 space-y-3 text-[#1F2937]">
            @for (bullet of bullets(); track bullet) {
              <li class="flex items-start gap-3">
                <span
                  class="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#6FBF8F] text-xs font-bold text-white"
                >
                  ✓
                </span>
                <span>{{ bullet }}</span>
              </li>
            }
          </ul>

          <div class="mt-8">
            <app-cta-button
              [label]="ctaLabel()"
              [phone]="whatsAppPhone()"
              [message]="whatsAppMessage()"
            />
          </div>
        </div>

        <div class="rounded-2xl border border-[#6FBF8F]/35 bg-[#F7F9FA] p-6 md:p-8">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-[#6FBF8F]">Próxima turma</p>
          <p class="mt-4 text-3xl font-bold text-[#1F2937]">Curso 100% Presencial (36h)</p>
          <p class="mt-3 text-[#6B7280]">
            Conteúdo intensivo para dominar avaliação, conduta e evolução de pacientes com dor.
          </p>
          <p class="mt-6 rounded-xl bg-[#F2D6D6] px-4 py-3 text-sm font-medium text-[#1F2937]">
            Vagas limitadas para manter o acompanhamento prático individual.
          </p>
        </div>
      </div>
    </section>
  `
})
export class HeroComponent {
  readonly headline = input.required<string>();
  readonly subheadline = input.required<string>();
  readonly bullets = input.required<string[]>();
  readonly ctaLabel = input.required<string>();
  readonly whatsAppPhone = input.required<string>();
  readonly whatsAppMessage = input.required<string>();
}
