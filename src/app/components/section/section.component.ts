import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section',
  standalone: true,
  template: `
    <section [id]="sectionId()" class="scroll-mt-24 py-12 md:py-16">
      <div class="mx-auto max-w-6xl px-4 md:px-8">
        @if (eyebrow()) {
          <p class="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
            {{ eyebrow() }}
          </p>
        }

        <h2 class="text-2xl font-bold text-slate-900 md:text-4xl">{{ title() }}</h2>

        @if (subtitle()) {
          <p class="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">
            {{ subtitle() }}
          </p>
        }

        <div class="mt-8">
          <ng-content />
        </div>
      </div>
    </section>
  `
})
export class SectionComponent {
  readonly sectionId = input<string>('');
  readonly eyebrow = input<string>('');
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
}
