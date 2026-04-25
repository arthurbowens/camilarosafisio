import { Component, computed, inject, input } from '@angular/core';
import { WhatsappService } from '../../services/whatsapp.service';

@Component({
  selector: 'app-cta-button',
  standalone: true,
  template: `
    <a
      [href]="whatsAppLink()"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex w-full items-center justify-center rounded-xl px-6 py-3 text-center text-base font-semibold transition md:w-auto"
      [class]="buttonClass()"
      [attr.aria-label]="label()"
    >
      {{ label() }}
    </a>
  `
})
export class CtaButtonComponent {
  private readonly whatsappService = inject(WhatsappService);

  readonly label = input.required<string>();
  readonly phone = input.required<string>();
  readonly message = input.required<string>();
  readonly variant = input<'primary' | 'secondary'>('primary');

  readonly whatsAppLink = computed(() =>
    this.whatsappService.buildLink(this.phone(), this.message())
  );

  readonly buttonClass = computed(() =>
    this.variant() === 'secondary'
      ? 'bg-[#FFFFFF] text-[#1F2937] border border-[#6FBF8F] hover:bg-[#F7F9FA]'
      : 'bg-[#22C55E] text-white shadow-lg shadow-[#22C55E]/35 hover:bg-[#16A34A]'
  );
}
