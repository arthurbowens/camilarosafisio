import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WhatsappService {
  buildLink(phone: string, message: string): string {
    const cleanedPhone = phone.replace(/\D/g, '');
    const encodedMessage = encodeURIComponent(message.trim());

    return `https://wa.me/${cleanedPhone}?text=${encodedMessage}`;
  }
}
